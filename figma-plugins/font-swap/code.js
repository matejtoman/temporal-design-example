// Temporal Font Swap: swaps one font family for another (e.g. Inter <-> Aeonik)
// in the selection, the current page, the whole file, or in the local text styles.
// Runs in the Figma desktop app, so it can use fonts installed on this computer.

// ---------- style matching (pure, tested in test.js) ----------

// Order matters: compound names come before the plain ones they contain
// ("extralight" before "light", "semibold" before "bold").
var WEIGHTS = [
  ['extralight', 200], ['ultralight', 200],
  ['extrabold', 800], ['ultrabold', 800],
  ['semibold', 600], ['demibold', 600],
  ['hairline', 100], ['thin', 100], ['air', 100],
  ['light', 300], ['book', 350],
  ['regular', 400], ['normal', 400], ['roman', 400],
  ['medium', 500], ['bold', 700],
  ['black', 900], ['heavy', 900]
];

function parseStyle(style) {
  var s = String(style).toLowerCase().replace(/[\s_-]/g, '');
  var italic = s.indexOf('italic') !== -1 || s.indexOf('oblique') !== -1;
  var weight = 400;
  for (var i = 0; i < WEIGHTS.length; i++) {
    if (s.indexOf(WEIGHTS[i][0]) !== -1) { weight = WEIGHTS[i][1]; break; }
  }
  return { weight: weight, italic: italic };
}

// Closest target style: same italic first, then nearest weight.
function pickStyle(sourceStyle, targetStyles) {
  if (!targetStyles || !targetStyles.length) return null;
  if (targetStyles.indexOf(sourceStyle) !== -1) return sourceStyle;
  var src = parseStyle(sourceStyle);
  var best = null;
  var bestScore = Infinity;
  for (var i = 0; i < targetStyles.length; i++) {
    var p = parseStyle(targetStyles[i]);
    var score = Math.abs(p.weight - src.weight) + (p.italic === src.italic ? 0 : 1000);
    if (score < bestScore) { best = targetStyles[i]; bestScore = score; }
  }
  return best;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { parseStyle: parseStyle, pickStyle: pickStyle };
}

// ---------- plugin ----------

if (typeof figma !== 'undefined') {
  figma.showUI(__html__, { width: 360, height: 520, themeColors: true });

  (async function init() {
    var fonts = await figma.listAvailableFontsAsync();
    var families = Array.from(new Set(fonts.map(function (f) { return f.fontName.family; }))).sort();
    var saved = (await figma.clientStorage.getAsync('settings')) || {};
    figma.ui.postMessage({
      type: 'init',
      families: families,
      settings: saved,
      selectionCount: figma.currentPage.selection.length
    });
  })();

  figma.on('selectionchange', function () {
    figma.ui.postMessage({ type: 'selection', count: figma.currentPage.selection.length });
  });

  figma.ui.onmessage = async function (msg) {
    if (msg.type !== 'swap') return;
    var from = String(msg.from || '').trim();
    var to = String(msg.to || '').trim();
    var scope = msg.scope;
    await figma.clientStorage.setAsync('settings', { from: from, to: to, scope: scope });
    try {
      if (!from || !to) throw new Error('Fill in both font families.');
      if (from === to) throw new Error('"From" and "To" are the same family.');
      var result = scope === 'styles'
        ? await swapStyles(from, to)
        : await swapNodes(from, to, scope);
      figma.ui.postMessage({ type: 'done', result: result });
      figma.notify(result.summary);
    } catch (e) {
      figma.ui.postMessage({ type: 'error', message: e && e.message ? e.message : String(e) });
    }
  };
}

async function makeResolver(to) {
  var fonts = await figma.listAvailableFontsAsync();
  var targetStyles = fonts
    .filter(function (f) { return f.fontName.family === to; })
    .map(function (f) { return f.fontName.style; });
  if (!targetStyles.length) {
    throw new Error('"' + to + '" is not available. Install it on this computer and restart Figma.');
  }
  var mapping = {};
  var loaded = {};
  async function load(fontName) {
    var key = fontName.family + '|' + fontName.style;
    if (!loaded[key]) { await figma.loadFontAsync(fontName); loaded[key] = true; }
  }
  async function target(sourceStyle) {
    if (!(sourceStyle in mapping)) mapping[sourceStyle] = pickStyle(sourceStyle, targetStyles);
    var fn = { family: to, style: mapping[sourceStyle] };
    await load(fn);
    return fn;
  }
  return { target: target, load: load, mapping: mapping };
}

async function collectTextNodes(scope) {
  if (scope === 'selection') {
    var sel = figma.currentPage.selection;
    if (!sel.length) throw new Error('Select at least one layer, or choose another scope.');
    var out = [];
    for (var i = 0; i < sel.length; i++) {
      var n = sel[i];
      if (n.type === 'TEXT') out.push(n);
      if ('findAllWithCriteria' in n) out = out.concat(n.findAllWithCriteria({ types: ['TEXT'] }));
    }
    return out;
  }
  if (scope === 'page') return figma.currentPage.findAllWithCriteria({ types: ['TEXT'] });
  if (scope === 'file') {
    await figma.loadAllPagesAsync();
    return figma.root.findAllWithCriteria({ types: ['TEXT'] });
  }
  throw new Error('Unknown scope: ' + scope);
}

async function swapNodes(from, to, scope) {
  var r = await makeResolver(to);
  var texts = await collectTextNodes(scope);
  var changed = 0, ranges = 0, detached = 0;
  var skipped = [];
  for (var i = 0; i < texts.length; i++) {
    var node = texts[i];
    try {
      if (node.characters.length === 0) {
        if (node.fontName !== figma.mixed && node.fontName.family === from) {
          await r.load(node.fontName);
          node.fontName = await r.target(node.fontName.style);
          changed++;
        }
        continue;
      }
      var segs = node.getStyledTextSegments(['fontName']).filter(function (s) {
        return s.fontName.family === from;
      });
      if (!segs.length) continue;
      if (node.hasMissingFont) { skipped.push(node.name + ' (missing font)'); continue; }
      var hadStyle = typeof node.textStyleId === 'string' && node.textStyleId !== '';
      for (var j = 0; j < segs.length; j++) {
        await r.load(segs[j].fontName);
        node.setRangeFontName(segs[j].start, segs[j].end, await r.target(segs[j].fontName.style));
        ranges++;
      }
      if (hadStyle && node.textStyleId !== '' && node.textStyleId !== figma.mixed) {
        // still linked: nothing to report
      } else if (hadStyle) {
        detached++;
      }
      changed++;
    } catch (e) {
      skipped.push(node.name + ' (' + (e && e.message ? e.message : e) + ')');
    }
  }
  return {
    summary: 'Swapped ' + from + ' → ' + to + ' in ' + changed + ' text layer' + (changed === 1 ? '' : 's'),
    changed: changed,
    ranges: ranges,
    detached: detached,
    scanned: texts.length,
    mapping: r.mapping,
    skipped: skipped
  };
}

async function swapStyles(from, to) {
  var r = await makeResolver(to);
  var styles = await figma.getLocalTextStylesAsync();
  var changed = [];
  var skipped = [];
  for (var i = 0; i < styles.length; i++) {
    var st = styles[i];
    if (st.fontName.family !== from) continue;
    try {
      await r.load(st.fontName);
      st.fontName = await r.target(st.fontName.style);
      changed.push(st.name);
    } catch (e) {
      skipped.push(st.name + ' (' + (e && e.message ? e.message : e) + ')');
    }
  }
  return {
    summary: 'Swapped ' + from + ' → ' + to + ' in ' + changed.length + ' text style' + (changed.length === 1 ? '' : 's'),
    changed: changed.length,
    styles: changed,
    mapping: r.mapping,
    skipped: skipped
  };
}
