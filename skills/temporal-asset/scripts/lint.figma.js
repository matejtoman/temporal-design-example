// Paste figma-plugins/contrast-check/core.js ABOVE this block in the same `use_figma` call.
// Audits every variant in one request section on "10 · Generated": WCAG contrast (core.js)
// plus the token rules on the nodes the skill drew itself (no unbound solid paints, no text
// without a text style; instances are skipped, they inherit the library's bindings) and the
// Deck rules (Texture/Grain full frame UNDER the content, no grain on a content box, softer Dark grain,
// no Texture/Noise effect style), no off-brand colours
// (unbound solids or gradient stops), the CTA button count allowed for the format and the retired
// elements (docs/dos-and-donts.md "Deprecated": Collage/Cutout, Collage/Paper note, real space photos).
const SECTION_ID = '__SECTION_ID__';
const page = figma.root.children.find(p => p.name === '10 · Generated');
await figma.setCurrentPageAsync(page);
const sec = await figma.getNodeByIdAsync(SECTION_ID);
const insideInstance = (n, root) => { for (let q = n.parent; q && q !== root; q = q.parent) if (q.type === 'INSTANCE') return true; return false; };
// Channel rules (docs/dos-and-donts.md): CTA buttons allowed per format, keyed by frame size.
// 0 = social, event social, email/blog headers, backdrops, signage, badges. 1 = web, slides (closing), print.
const MAX_BUTTONS = { '1440x810': 1, '390x844': 1, '1920x1080': 1, '816x1056': 1, '794x1123': 1,
  '1080x1080': 0, '1080x1350': 0, '1080x1920': 0, '1200x627': 1, '1600x900': 0, '1200x400': 0,
  '3000x2000': 0, '600x900': 0, '1200x1800': 0, '1584x396': 0, '1500x500': 0, '1200x630': 1 };
// Retired 2026-11-28: shaped cutouts (torn paper, porthole, arch, star, float, stepped), the torn-edge Paper note,
// and the six AI NASA-style space photos (astronaut, rocket, moon + lander, ringed planet, satellite, dish).
const RETIRED_COMPONENT = /^(Collage\/Cutout|Collage\/Paper note|DEPRECATED)|astronaut/i;
const RETIRED_IMAGE_HASHES = ['358a9824', '3b2bda1a', '2cfb3752', '271ba522', 'cebcc536', '891fcfb8']; // first 8 chars of imageHash
const report = [];
for (const v of sec.children) {
  if (v.type !== 'FRAME') continue;
  const a = await auditContrast(v, { level: 'AA', limit: 20 });
  const rawPaints = [], unstyledText = [], offBrandGradients = [];
  let buttons = 0;
  for (const n of v.findAll(() => true)) {
    if (n.type === 'INSTANCE' && !insideInstance(n, v)) {
      const mc = await n.getMainComponentAsync();
      const setName = mc && mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.name : (mc ? mc.name : n.name);
      if (/^Button\b/.test(setName)) buttons++;
    }
    if (n.type === 'INSTANCE' || insideInstance(n, v)) continue;
    const paints = [...(Array.isArray(n.fills) ? n.fills : []), ...(Array.isArray(n.strokes) ? n.strokes : [])];
    // No off-brand colours: every solid and every gradient stop must be bound to a brand variable.
    if (paints.some(p => p.type === 'SOLID' && !(p.boundVariables && p.boundVariables.color))) rawPaints.push(n.id + ' ' + n.name);
    if (paints.some(p => p.type && p.type.indexOf('GRADIENT') === 0 && p.gradientStops.some(s => !(s.boundVariables && s.boundVariables.color)))) offBrandGradients.push(n.id + ' ' + n.name);
    if (n.type === 'TEXT' && !n.textStyleId) unstyledText.push(n.id + ' ' + n.name);
  }
  const retired = [];
  for (const n of v.findAll(() => true)) {
    if (n.type === 'INSTANCE') {
      const mc = await n.getMainComponentAsync();
      const setName = mc && mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.name : (mc ? mc.name : n.name);
      if (RETIRED_COMPONENT.test(setName) || RETIRED_COMPONENT.test(n.name)) retired.push(n.id + ' ' + n.name + ' (retired component)');
    }
    if (Array.isArray(n.fills) && n.fills.some(p => p.type === 'IMAGE' && p.imageHash && RETIRED_IMAGE_HASHES.includes(p.imageHash.slice(0, 8)))) retired.push(n.id + ' ' + n.name + ' (retired space photo)');
  }
  const maxButtons = MAX_BUTTONS[Math.round(v.width) + 'x' + Math.round(v.height)];
  // Deck rules (Q30, 2026-11-28): one Texture/Grain, full frame, under the content. Only background layers
  // (same list as k.grain in kit.figma.js) may sit below it, and no grain sits inside a content box
  // (grain nested in an Atmosphere/* instance is part of the background and fine). Dark grain ≤ 70%.
  const BACKGROUND_LAYER = /^(Atmosphere\/|Grid\/|Grid · |Mark\/Orbit arc|Orbit arc|Starfield|Glow|Asteroid|Marker|\+$|Perspective floor|Holographic|Background)/;
  const isGrain = n => n.type === 'INSTANCE' && n.name === 'Texture/Grain';
  const grains = v.children.filter(isGrain);
  const g = grains[0];
  const grain = {
    present: grains.length === 1,
    fullFrame: !!g && Math.round(g.x) === 0 && Math.round(g.y) === 0 && Math.round(g.width) === Math.round(v.width) && Math.round(g.height) === Math.round(v.height),
    // content layers painted under the grain, i.e. with grain on top of them
    contentUnderGrain: g ? v.children.slice(0, v.children.indexOf(g)).filter(c => !BACKGROUND_LAYER.test(c.name)).map(c => c.id + ' ' + c.name) : [],
    // grain instances inside content boxes (cards, panels, inputs)
    grainInBox: v.findAll(n => isGrain(n) && n.parent !== v).filter(n => { for (let q = n.parent; q && q !== v; q = q.parent) if (/^Atmosphere\//.test(q.name)) return false; return true; }).map(n => n.id + ' in ' + n.parent.name),
    darkTooStrong: !!g && !(g.variantProperties && g.variantProperties.Mode === 'Light') && g.opacity > 0.71
  };
  grain.ok = grain.present && grain.fullFrame && !grain.contentUnderGrain.length && !grain.grainInBox.length && !grain.darkTooStrong;
  const noiseStyle = [];
  for (const n of [v, ...v.findAll(n => 'effectStyleId' in n && !!n.effectStyleId)]) {
    if (!n.effectStyleId) continue; const st = await figma.getStyleByIdAsync(n.effectStyleId);
    if (st && /noise/i.test(st.name)) noiseStyle.push(n.id + ' ' + n.name);
  }
  report.push({ variant: v.name, id: v.id, ...a.counts, issues: a.results, rawPaints, offBrandGradients, unstyledText, grain, noiseStyle, retired,
    buttons, maxButtons: maxButtons === undefined ? "unknown size: use the nearest format" : maxButtons });
}
return report;
