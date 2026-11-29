// Paste figma-plugins/contrast-check/core.js ABOVE this block in the same `use_figma` call.
// Audits every variant in one request section on "10 · Generated": WCAG contrast (core.js)
// plus the token rules on the nodes the skill drew itself (no unbound solid paints, no text
// without a text style; instances are skipped, they inherit the library's bindings) and the
// Deck rules (Texture/Grain full frame UNDER the content, no grain on a content box, toned-down grain,
// no Texture/Noise effect style), no off-brand colours
// (unbound solids or gradient stops), the CTA button count allowed for the format, and the 2026-11-28 rules:
// nothing retired (golden ratio / spiral / Fibonacci / isometric grids), nothing but the ground behind the
// logo or in its clear space (half the mark height on every side), nothing but the ground (and the hairline
// grid) behind text; and the register rule:
// Ziggy only in a Community / DevRel variant (a variant or section name containing "Community" or "DevRel").
// Also the retired collage pieces (docs/dos-and-donts.md "Deprecated": Collage/Cutout, Collage/Paper note, real space photos).
// 2026-11-29: Atmosphere/Planet is retired (RETIRED_COMPONENT); Atmosphere/Space background counts as ground (GROUND);
// logoColor lists any Logo/Temporal instance with Color=Accent or with visible vector fills other than solid white or black
// (tokens color/text/primary, on-dark, on-light, or an unbound pure white/black).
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
const RETIRED_COMPONENT = /^(Atmosphere\/Planet|Collage\/Cutout|Collage\/Paper note|Collage\/Tape|Collage\/Stamp|Slides\/B Collage\/Tape|DEPRECATED)|astronaut/i;
const RETIRED_IMAGE_HASHES = ['358a9824', '3b2bda1a', '2cfb3752', '271ba522', 'cebcc536', '891fcfb8']; // first 8 chars of imageHash

// ---- Clear-zone geometry (logo clear space, elements behind text) -----------------------------------------------
// Ground = what may sit behind the logo and its clear space: base fill, starfield, holographic light, glow, grain.
const GROUND = /^(Atmosphere\/(Starfield|Space background|Holographic light|Glow)|Texture\/Grain|Shape\/Glow|Starfield|Glow|Holographic|Atmos \/ |Background)/;
// Hairline grid and its small nodes/marks may run behind text (never behind the logo).
const HAIRLINE = /^(Lines \/ |Grid lines$|Nodes \/ |Marks \/ )/;
const RETIRED = /^Grid\/(Golden spiral|Fibonacci modular|Isometric depth|Galaxy spiral)$|golden[ -](spiral|ratio|angle)|spiral|fibonacci|isometric/i;
const rb = n => { const b = n.absoluteRenderBounds || n.absoluteBoundingBox; return b ? { x: b.x, y: b.y, w: b.width, h: b.height } : null; };
const isect = (a, b) => a && b && a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const clipTo = (a, c) => { if (!c) return a; const x = Math.max(a.x, c.x), y = Math.max(a.y, c.y), x2 = Math.min(a.x + a.w, c.x + c.w), y2 = Math.min(a.y + a.h, c.y + c.h); return x2 > x && y2 > y ? { x, y, w: x2 - x, h: y2 - y } : null; };
const holds = (o, i, t = 2) => o.x - t <= i.x && o.y - t <= i.y && o.x + o.w + t >= i.x + i.w && o.y + o.h + t >= i.y + i.h;
const within = (a, b) => { for (let q = b; q; q = q.parent) if (q === a) return true; return false; };
const segInRect = (p, q, r) => {
  const inR = a => a[0] >= r.x && a[0] <= r.x + r.w && a[1] >= r.y && a[1] <= r.y + r.h;
  if (inR(p) || inR(q)) return true;
  let t0 = 0, t1 = 1; const dx = q[0] - p[0], dy = q[1] - p[1];
  for (const [pp, qq] of [[-dx, p[0] - r.x], [dx, r.x + r.w - p[0]], [-dy, p[1] - r.y], [dy, r.y + r.h - p[1]]]) {
    if (pp === 0) { if (qq < 0) return false; } else { const u = qq / pp; if (pp < 0) { if (u > t1) return false; if (u > t0) t0 = u; } else { if (u < t0) return false; if (u < t1) t1 = u; } }
  }
  return true;
};
// Polylines of every vector, ellipse, line and rectangle inside a graphic instance (Grid/*, Mark/*, Frame/*), in page coordinates.
function outlines(root) {
  const out = [];
  for (const n of root.findAll(x => ['VECTOR', 'ELLIPSE', 'LINE', 'RECTANGLE'].includes(x.type) && x.visible)) {
    const t = n.absoluteTransform, ap = (x, y) => [t[0][0] * x + t[0][1] * y + t[0][2], t[1][0] * x + t[1][1] * y + t[1][2]];
    let lines = [];
    if (n.type === 'ELLIPSE') { const p = []; for (let k = 0; k <= 240; k++) { const a = k / 240 * 2 * Math.PI; p.push(ap(n.width / 2 + n.width / 2 * Math.cos(a), n.height / 2 + n.height / 2 * Math.sin(a))); } lines.push(p); }
    else if (n.type === 'LINE') lines.push([ap(0, 0), ap(n.width, 0)]);
    else if (n.type === 'RECTANGLE') lines.push([ap(0, 0), ap(n.width, 0), ap(n.width, n.height), ap(0, n.height), ap(0, 0)]);
    else for (const path of n.vectorPaths) {
      const tk = path.data.match(/[MLCQZ]|-?\d*\.?\d+(?:e-?\d+)?/g) || []; let i = 0, cmd = '', cx = 0, cy = 0, sx = 0, sy = 0, sub = [];
      const flush = () => { if (sub.length) lines.push(sub); sub = []; };
      while (i < tk.length) {
        if (/[MLCQZ]/.test(tk[i])) cmd = tk[i++];
        if (cmd === 'Z') { sub.push(ap(sx, sy)); flush(); continue; }
        if (cmd === 'M') { flush(); cx = +tk[i++]; cy = +tk[i++]; sx = cx; sy = cy; sub.push(ap(cx, cy)); cmd = 'L'; }
        else if (cmd === 'L') { cx = +tk[i++]; cy = +tk[i++]; sub.push(ap(cx, cy)); }
        else if (cmd === 'C') { const a = [+tk[i++], +tk[i++], +tk[i++], +tk[i++], +tk[i++], +tk[i++]]; for (let s = 1; s <= 10; s++) { const u = s / 10, m = 1 - u; sub.push(ap(m*m*m*cx + 3*m*m*u*a[0] + 3*m*u*u*a[2] + u*u*u*a[4], m*m*m*cy + 3*m*m*u*a[1] + 3*m*u*u*a[3] + u*u*u*a[5])); } cx = a[4]; cy = a[5]; }
        else if (cmd === 'Q') { const a = [+tk[i++], +tk[i++], +tk[i++], +tk[i++]]; for (let s = 1; s <= 8; s++) { const u = s / 8, m = 1 - u; sub.push(ap(m*m*cx + 2*m*u*a[0] + u*u*a[2], m*m*cy + 2*m*u*a[1] + u*u*a[3])); } cx = a[2]; cy = a[3]; }
        else break;
      }
      flush();
    }
    let clip = null;
    for (let q = n.parent; q && q !== root.parent; q = q.parent) if ('clipsContent' in q && q.clipsContent && q.absoluteBoundingBox) { const b = q.absoluteBoundingBox; clip = clipTo({ x: b.x, y: b.y, w: b.width, h: b.height }, clip) || { x: 0, y: 0, w: 0, h: 0 }; }
    out.push({ name: n.name, lines, clip });
  }
  return out;
}
// Names of the outline groups (e.g. "Lines / grid", "Nodes / teal", "Orbit") whose geometry crosses `rect`.
function crossing(inst, rect) {
  const names = new Set();
  for (const o of outlines(inst)) {
    const r = clipTo(rect, o.clip); if (!r) continue;
    if (o.lines.some(l => { for (let k = 0; k < l.length - 1; k++) if (segInRect(l[k], l[k + 1], r)) return true; return false; })) names.add(o.name);
  }
  return [...names];
}
// Elements of an asset frame that can overlap something: instances and plain nodes, plus filled containers (panels).
function parts(F) {
  const out = [];
  const walk = (node, clip) => {
    for (const c of node.children || []) {
      if (!c.visible) continue;
      if (c.type === 'FRAME' || c.type === 'GROUP') {
        const filled = c.type === 'FRAME' && Array.isArray(c.fills) && c.fills.some(f => f.visible !== false);
        let nclip = clip; if (c.type === 'FRAME' && c.clipsContent) nclip = clipTo(rb(c) || { x: 0, y: 0, w: 0, h: 0 }, clip) || { x: 0, y: 0, w: 0, h: 0 };
        if (filled) out.push({ n: c, clip, panel: true });
        walk(c, nclip);
      } else out.push({ n: c, clip });
    }
  };
  walk(F, null); return out;
}
const kindOf = n => /^(Grid|Frame|Pattern)\//.test(n.name) ? 'grid' : /^Mark\//.test(n.name) ? 'mark' : /^Pixel blocks/.test(n.name) ? 'pixel-blocks' : /^Atmosphere\//.test(n.name) ? 'atmosphere' : /^Collage\//.test(n.name) ? 'collage' : n.type === 'TEXT' ? 'text' : n.type === 'INSTANCE' ? 'component' : 'shape';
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
  // (grain nested in an Atmosphere/* instance is part of the background and fine). Grain at or below the toned-down values.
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
    // Grain strength (2026-11-28 tone-down): Dark dust <= 17.5% and tile <= 40% of the component (x instance opacity), Light noise <= 6%.
    // A grain above these values is the old, dirty one (detached or overridden); the instance itself stays at 100%.
    darkTooStrong: !!g && !(g.variantProperties && g.variantProperties.Mode === 'Light') &&
      (g.opacity > 1.001 || g.children.some(c => /dust/i.test(c.name) && c.opacity * g.opacity > 0.18) || g.children.some(c => /tile/i.test(c.name) && c.opacity * g.opacity > 0.41)),
    lightTooStrong: !!g && !!(g.variantProperties && g.variantProperties.Mode === 'Light') &&
      g.children.some(c => (c.effects || []).some(e => e.type === 'NOISE' && e.color && e.color.a * g.opacity > 0.061))
  };
  grain.ok = grain.present && grain.fullFrame && !grain.contentUnderGrain.length && !grain.grainInBox.length && !grain.darkTooStrong && !grain.lightTooStrong;

  // 2026-11-28 rules. Retired grids, golden-ratio / spiral / Fibonacci / isometric names.
  const deprecated = [];
  for (const n of [v, ...v.findAll(() => true)]) {
    if (RETIRED.test(n.name)) { deprecated.push(n.id + ' ' + n.name); continue; }
    if (n.type === 'INSTANCE' && !insideInstance(n, v)) { const mc = await n.getMainComponentAsync(); const nm = mc ? (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.name : mc.name) : ''; if (RETIRED.test(nm)) deprecated.push(n.id + ' ' + nm); }
  }
  // Logo clear space: nothing but the ground inside half the mark height around the Temporal logo.
  const logoZone = [], textOverlap = [];
  const els = parts(v);
  for (const L of v.findAll(n => n.type === 'INSTANCE' && /^Logo\/Temporal/.test(n.name))) {
    const lb = L.absoluteBoundingBox, pad = lb.height / 2, zone = { x: lb.x - pad, y: lb.y - pad, w: lb.width + 2 * pad, h: lb.height + 2 * pad };
    for (const { n, clip, panel } of els) {
      if (n === L || within(n, L) || within(L, n) || GROUND.test(n.name)) continue;
      const b = rb(n); const bb = b && (clip ? clipTo(b, clip) : b); if (!bb || !isect(bb, zone)) continue;
      const k = kindOf(n);
      if (k === 'grid' || k === 'mark') { const c = crossing(n, zone); if (c.length) logoZone.push(L.id + ' ← ' + n.id + ' ' + n.name + ' [' + c.slice(0, 3).join(', ') + ']'); }
      else logoZone.push(L.id + ' ← ' + n.id + ' ' + n.name + (panel ? ' (panel)' : ' (' + k + ')'));
    }
  }
  // Logo colour (2026-11-29): the logo is only solid white or solid black. Report Color=Accent variants and any
  // visible vector fill that is not a white/black token (or an unbound pure white/black).
  const logoColor = [];
  const OKLOGO = /^color\/text\/(primary|on-dark|on-light)$/;
  for (const L of v.findAll(n => n.type === 'INSTANCE' && /^Logo\/Temporal/.test(n.name))) {
    const mc = await L.getMainComponentAsync();
    if (mc && /Color=Accent/i.test(mc.name)) { logoColor.push(L.id + ' ' + L.name + ' (Color=Accent)'); continue; }
    for (const g of L.findAll(x => ['VECTOR', 'BOOLEAN_OPERATION', 'ELLIPSE', 'RECTANGLE', 'STAR', 'POLYGON'].includes(x.type) && x.visible)) {
      for (const p of (Array.isArray(g.fills) ? g.fills : [])) {
        if (p.visible === false) continue;
        if (p.type !== 'SOLID') { logoColor.push(L.id + ' ' + g.id + ' (' + p.type + ' fill)'); continue; }
        const bv = p.boundVariables && p.boundVariables.color;
        if (bv) { const va = await figma.variables.getVariableByIdAsync(bv.id); if (va && OKLOGO.test(va.name)) continue; logoColor.push(L.id + ' ' + g.id + ' (' + (va ? va.name : 'unknown variable') + ')'); continue; }
        const { r, g: gg, b } = p.color, white = r > 0.96 && gg > 0.96 && b > 0.96, black = r < 0.1 && gg < 0.1 && b < 0.1;
        if (!white && !black) logoColor.push(L.id + ' ' + g.id + ' (unbound ' + [r, gg, b].map(c => Math.round(c * 255)).join(',') + ')');
      }
    }
  }
  // Text readability: nothing but the ground and the hairline grid behind or across a line of text.
  for (const T of v.findAll(n => n.type === 'TEXT' && n.visible && n.characters.trim().length)) {
    if (insideInstance(T, v)) continue;
    const tb = rb(T); if (!tb) continue;
    for (const { n, clip, panel } of els) {
      if (n === T || within(n, T) || within(T, n) || GROUND.test(n.name) || /scrim/i.test(n.name)) continue;
      const b = rb(n); const bb = b && (clip ? clipTo(b, clip) : b); if (!bb || !isect(bb, tb)) continue;
      const k = kindOf(n);
      if (k === 'grid' || k === 'mark') { const c = crossing(n, tb).filter(x => !HAIRLINE.test(x)); if (c.length) textOverlap.push(T.id + ' ← ' + n.id + ' ' + n.name + ' [' + c.slice(0, 3).join(', ') + ']'); continue; }
      if (k === 'text') { textOverlap.push(T.id + ' ← ' + n.id + ' text'); continue; }
      if ((k === 'shape' || k === 'component' || panel) && holds(bb, tb) && !/^(Pixel blocks|Atmosphere|Collage\/(Cutout|Float))/.test(n.name)) continue; // panel, tag or button that holds the text
      textOverlap.push(T.id + ' ← ' + n.id + ' ' + n.name + ' (' + (panel ? 'panel' : k) + ')');
    }
  }
  const noiseStyle = [];
  for (const n of [v, ...v.findAll(n => 'effectStyleId' in n && !!n.effectStyleId)]) {
    if (!n.effectStyleId) continue; const st = await figma.getStyleByIdAsync(n.effectStyleId);
    if (st && /noise/i.test(st.name)) noiseStyle.push(n.id + ' ' + n.name);
  }
  // Registers (2026-11-28): Ziggy appears only in the Community / DevRel register. Any layer or component named
  // Ziggy (artwork, slot or placeholder) in an Enterprise variant is an error.
  const register = /community|devrel/i.test(v.name + ' ' + sec.name) ? 'community' : 'enterprise';
  const ziggy = v.findAll(n => /ziggy/i.test(n.name)).map(n => n.id + ' ' + n.name);
  const ziggyInEnterprise = register === 'enterprise' ? ziggy : [];
  // Community-only traits: 8-bit pixel shapes and colour-stripe barcodes. Name them 'Pixel ring', 'Pixel bracket',
  // 'Pixel chevron' or 'Stripe barcode' when you build them (Pixel blocks/* are fine in both registers).
  const communityOnlyInEnterprise = register === 'enterprise' ? v.findAll(n => /^(Pixel (ring|bracket|chevron)|Stripe barcode)/i.test(n.name)).map(n => n.id + ' ' + n.name) : [];
  report.push({ variant: v.name, id: v.id, ...a.counts, issues: a.results, rawPaints, offBrandGradients, unstyledText, grain, noiseStyle, retired, deprecated, logoZone, textOverlap, logoColor,
    register, ziggyInEnterprise, communityOnlyInEnterprise,
    buttons, maxButtons: maxButtons === undefined ? "unknown size: use the nearest format" : maxButtons });
}
return report;
