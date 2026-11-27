// Plugin shell for the contrast audit. build.js prepends core.js to this file to make code.js.

figma.showUI(__html__, { width: 380, height: 560, themeColors: true });

function postSelection() {
  figma.ui.postMessage({ type: 'selection', count: figma.currentPage.selection.length });
}
postSelection();
figma.on('selectionchange', postSelection);

figma.ui.onmessage = async function (msg) {
  if (msg.type === 'run') {
    try {
      var roots = [];
      if (msg.scope === 'selection') {
        roots = figma.currentPage.selection.slice();
        if (!roots.length) throw new Error('Select a frame or layers first, or choose "Current page".');
      } else {
        roots = [figma.currentPage];
      }
      var merged = { level: msg.level, counts: { pass: 0, fail: 0, check: 0, scanned: 0 }, results: [], truncated: false };
      var seen = {};
      for (var i = 0; i < roots.length; i++) {
        var r = await auditContrast(roots[i], { level: msg.level, limit: 500 });
        for (var k in r.counts) merged.counts[k] += r.counts[k];
        for (var j = 0; j < r.results.length; j++) {
          if (seen[r.results[j].id]) continue;
          seen[r.results[j].id] = true;
          merged.results.push(r.results[j]);
        }
        merged.truncated = merged.truncated || r.truncated;
      }
      figma.ui.postMessage({ type: 'result', result: merged });
      figma.notify(merged.counts.fail ? merged.counts.fail + ' contrast fail(s)' : 'No contrast fails at ' + msg.level);
    } catch (e) {
      figma.ui.postMessage({ type: 'error', message: e && e.message ? e.message : String(e) });
    }
  }
  if (msg.type === 'select') {
    var node = await figma.getNodeByIdAsync(msg.id);
    if (node) {
      figma.currentPage.selection = [node];
      figma.viewport.scrollAndZoomIntoView([node]);
    }
  }
};
