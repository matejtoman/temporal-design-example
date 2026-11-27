// WCAG contrast audit core. Shared by the Contrast Check plugin (plugin.js, bundled
// into code.js by build.js) and by Claude, which pastes this file into a `use_figma`
// call and ends it with:  return await auditContrast(figma.currentPage, { level: 'AA' });
//
// For every visible text layer it finds the text color (resolving variables in the
// layer's own Light/Dark mode), finds what is painted behind it (overlapping lower
// siblings and ancestors, compositing semi-transparent layers), and computes the
// WCAG 2.x contrast ratio.

function srgbToLinear(c) {
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function luminance(rgb) {
  return 0.2126 * srgbToLinear(rgb.r) + 0.7152 * srgbToLinear(rgb.g) + 0.0722 * srgbToLinear(rgb.b);
}
function contrastRatio(a, b) {
  var la = luminance(a), lb = luminance(b);
  var hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}
function blend(top, alpha, bottom) {
  return {
    r: top.r * alpha + bottom.r * (1 - alpha),
    g: top.g * alpha + bottom.g * (1 - alpha),
    b: top.b * alpha + bottom.b * (1 - alpha)
  };
}
function toHex(c) {
  return '#' + [c.r, c.g, c.b].map(function (v) {
    return Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');
  }).join('').toUpperCase();
}

// Requirements per WCAG 2.x. Large = 24px+, or 18.66px+ at weight 700+.
function requiredRatio(fontSize, fontWeight, level) {
  var large = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
  if (level === 'AAA') return large ? 4.5 : 7;
  return large ? 3 : 4.5;
}

// Resolve a SOLID paint to {color, alpha}, following a bound color variable in the
// consumer's mode. Returns null for non-solid or invisible paints.
async function resolvePaint(paint, consumer) {
  if (!paint || paint.visible === false || paint.type !== 'SOLID') return null;
  var color = paint.color;
  var alpha = paint.opacity === undefined ? 1 : paint.opacity;
  var bound = paint.boundVariables && paint.boundVariables.color;
  if (bound && bound.id) {
    var v = await figma.variables.getVariableByIdAsync(bound.id);
    if (v) {
      var res = v.resolveForConsumer(consumer);
      if (res && res.value && typeof res.value === 'object' && 'r' in res.value) {
        color = { r: res.value.r, g: res.value.g, b: res.value.b };
        if (typeof res.value.a === 'number') alpha *= res.value.a;
      }
    }
  }
  return { color: color, alpha: alpha };
}

// Topmost visible fill of a node as {color, alpha}, or {kind:'image'|'gradient'} when
// the top visible paint is not solid, or null when the node paints nothing.
async function topFill(node) {
  if (!('fills' in node) || node.fills === figma.mixed || !Array.isArray(node.fills)) return null;
  var fills = node.fills;
  for (var i = fills.length - 1; i >= 0; i--) {
    var p = fills[i];
    if (p.visible === false || p.opacity === 0) continue;
    if (p.type === 'SOLID') {
      var r = await resolvePaint(p, node);
      if (r) { r.alpha *= nodeOpacity(node); return r; }
    }
    if (p.type === 'IMAGE' || p.type === 'VIDEO') return { kind: 'image' };
    if (p.type.indexOf('GRADIENT') === 0) return { kind: 'gradient' };
  }
  return null;
}
function nodeOpacity(node) { return 'opacity' in node ? node.opacity : 1; }

function contains(outer, inner) {
  if (!outer || !inner) return false;
  return outer.x <= inner.x + 0.5 && outer.y <= inner.y + 0.5 &&
    outer.x + outer.width >= inner.x + inner.width - 0.5 &&
    outer.y + outer.height >= inner.y + inner.height - 0.5;
}

// Collect what is behind `node`, top to bottom, until an opaque solid layer.
async function backgroundStack(node) {
  var box = node.absoluteBoundingBox;
  var stack = [];
  var current = node;
  while (current.parent && current.parent.type !== 'PAGE' && current.parent.type !== 'DOCUMENT') {
    var parent = current.parent;
    // Match by id: inside instances .children returns fresh wrappers, so indexOf gives -1.
    var curId = current.id;
    var idx = -1;
    for (var k = 0; k < parent.children.length; k++) { if (parent.children[k].id === curId) { idx = k; break; } }
    for (var i = idx - 1; i >= 0; i--) {
      var sib = parent.children[i];
      if (!sib.visible) continue;
      if (!contains(sib.absoluteBoundingBox, box)) continue;
      var f = await topFill(sib);
      if (!f) continue;
      stack.push({ fill: f, node: sib });
      if (f.kind || f.alpha >= 0.999) return stack;
    }
    var pf = await topFill(parent);
    if (pf) {
      stack.push({ fill: pf, node: parent });
      if (pf.kind || pf.alpha >= 0.999) return stack;
    }
    current = parent;
  }
  return stack;
}

async function auditTextNode(node, level) {
  if (!node.visible || node.characters.trim().length === 0) return null;
  // Hidden ancestors
  for (var a = node.parent; a && a.type !== 'PAGE'; a = a.parent) if (a.visible === false) return null;

  var segs = node.getStyledTextSegments(['fills', 'fontSize', 'fontWeight']);
  var stack = await backgroundStack(node);
  var bottom = stack.length ? stack[stack.length - 1].fill : null;
  var unknownBg = !bottom || bottom.kind || bottom.alpha < 0.999;
  var bg = null;
  if (!unknownBg) {
    bg = bottom.color;
    for (var i = stack.length - 2; i >= 0; i--) bg = blend(stack[i].fill.color, stack[i].fill.alpha, bg);
  }

  var worst = null;
  for (var s = 0; s < segs.length; s++) {
    var seg = segs[s];
    var fg = null;
    for (var k = seg.fills.length - 1; k >= 0; k--) {
      var rp = await resolvePaint(seg.fills[k], node);
      if (rp) { fg = rp; break; }
    }
    if (!fg) continue;
    var req = requiredRatio(seg.fontSize, seg.fontWeight, level);
    var entry = {
      id: node.id, name: node.name, text: node.characters.slice(0, 60),
      fontSize: seg.fontSize, fontWeight: seg.fontWeight, required: req
    };
    if (unknownBg) {
      entry.status = 'check';
      entry.reason = !bottom ? 'no background found (transparent to the page)'
        : bottom.kind ? 'text sits on an ' + bottom.kind + ', check by eye' : 'background is semi-transparent';
      entry.fg = toHex(fg.color);
    } else {
      var alpha = fg.alpha * nodeOpacity(node);
      var fgc = blend(fg.color, alpha, bg);
      var ratio = contrastRatio(fgc, bg);
      entry.ratio = Math.round(ratio * 100) / 100;
      entry.fg = toHex(fgc);
      entry.bg = toHex(bg);
      entry.status = ratio >= req ? 'pass' : 'fail';
    }
    if (!worst || rank(entry) > rank(worst)) worst = entry;
  }
  return worst;
}
function rank(e) {
  if (e.status === 'fail') return 3 + (e.required - (e.ratio || 0));
  if (e.status === 'check') return 2;
  return 1 - (e.ratio || 0) / 100;
}

// root: a page, frame or any node with children (or a text node).
// options: { level: 'AA' | 'AAA', includePasses: false, limit: 200 }
async function auditContrast(root, options) {
  options = options || {};
  var level = options.level || 'AA';
  var texts = root.type === 'TEXT' ? [root] : root.findAllWithCriteria({ types: ['TEXT'] });
  var results = [];
  var counts = { pass: 0, fail: 0, check: 0, scanned: texts.length };
  for (var i = 0; i < texts.length; i++) {
    try {
      var r = await auditTextNode(texts[i], level);
      if (!r) continue;
      counts[r.status]++;
      if (r.status !== 'pass' || options.includePasses) results.push(r);
    } catch (e) {
      counts.check++;
      results.push({ id: texts[i].id, name: texts[i].name, status: 'check', reason: 'error: ' + (e && e.message ? e.message : e) });
    }
  }
  results.sort(function (a, b) { return rank(b) - rank(a); });
  var limit = options.limit || 200;
  return { level: level, counts: counts, results: results.slice(0, limit), truncated: results.length > limit };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { contrastRatio: contrastRatio, requiredRatio: requiredRatio, blend: blend, toHex: toHex, luminance: luminance };
}
