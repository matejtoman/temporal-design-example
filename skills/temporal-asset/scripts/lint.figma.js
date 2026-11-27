// Paste figma-plugins/contrast-check/core.js ABOVE this block in the same `use_figma` call.
// Audits every variant in one request section on "10 · Generated": WCAG contrast (core.js)
// plus the token rules on the nodes the skill drew itself (no unbound solid paints, no text
// without a text style; instances are skipped, they inherit the library's bindings) and the
// Deck rules (Texture/Grain on top at full size, no Texture/Noise effect style).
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
  // Deck rules: Texture/Grain is the top layer at full size; nothing uses the deprecated Texture/Noise effect style.
  const top = v.children[v.children.length - 1];
  const grainOnTop = !!(top && top.type === 'INSTANCE' && top.name === 'Texture/Grain' && Math.round(top.width) === Math.round(v.width) && Math.round(top.height) === Math.round(v.height));
  const noiseStyle = [];
  for (const n of [v, ...v.findAll(n => 'effectStyleId' in n && !!n.effectStyleId)]) {
    if (!n.effectStyleId) continue; const st = await figma.getStyleByIdAsync(n.effectStyleId);
    if (st && /noise/i.test(st.name)) noiseStyle.push(n.id + ' ' + n.name);
  }
  report.push({ variant: v.name, id: v.id, ...a.counts, issues: a.results, rawPaints, unstyledText, grainOnTop, noiseStyle });
}
return report;
