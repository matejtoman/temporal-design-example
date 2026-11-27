// Paste figma-plugins/contrast-check/core.js ABOVE this block in the same `use_figma` call.
// Audits every variant in one request section on "10 · Generated": WCAG contrast (core.js)
// plus the token rules (no unbound solid paints, no text without a text style) on the nodes
// the skill drew itself (instances are skipped: they inherit the library's bindings).
const SECTION_ID = '__SECTION_ID__';
const page = figma.root.children.find(p => p.name === '10 · Generated');
await figma.setCurrentPageAsync(page);
const sec = await figma.getNodeByIdAsync(SECTION_ID);
const insideInstance = (n, root) => { for (let q = n.parent; q && q !== root; q = q.parent) if (q.type === 'INSTANCE') return true; return false; };
const report = [];
for (const v of sec.children) {
  if (v.type !== 'FRAME') continue;
  const a = await auditContrast(v, { level: 'AA', limit: 20 });
  const rawPaints = [], unstyledText = [];
  for (const n of v.findAll(() => true)) {
    if (n.type === 'INSTANCE' || insideInstance(n, v)) continue;
    const paints = [...(Array.isArray(n.fills) ? n.fills : []), ...(Array.isArray(n.strokes) ? n.strokes : [])];
    if (paints.some(p => p.type === 'SOLID' && !(p.boundVariables && p.boundVariables.color))) rawPaints.push(n.id + ' ' + n.name);
    if (n.type === 'TEXT' && !n.textStyleId) unstyledText.push(n.id + ' ' + n.name);
  }
  report.push({ variant: v.name, id: v.id, ...a.counts, issues: a.results, rawPaints, unstyledText });
}
return report;
