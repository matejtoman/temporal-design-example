// Temporal asset kit: helpers pasted at the top of every build `use_figma` call.
// Everything resolves to library tokens: variables (Color, Spacing & Radius), local text
// styles and local components. No raw hex, no new styles. Keep this file under ~8 KB.
//
//   const k = await kit();                     // loads variables, text styles, fonts
//   const page = await k.generatedPage();      // finds/creates "10 · Generated" and switches to it
//   const sec  = k.section('2026-11-27 · LinkedIn 1200×627 · Durable Execution 101', 1200, 627);
//   const v    = k.variant(sec, 'A · Grid-led', 1200, 627, 0, 'Dark');
//   k.fill(v, 'color/bg/canvas');
//   const t = await k.text(v, 'Display/L', 'Durable Execution 101', { color: 'color/text/primary', width: 700, x: 64, y: 160 });
//   const btn = await k.inst(v, '12:1640', { variant: { Style: 'Primary', Size: 'L' }, text: { 'Label#12:0': 'Save your seat' }, x: 64, y: 480 });

async function kit() {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  const colorCol = cols.find(c => c.name === 'Color');
  const V = {};
  for (const c of cols) for (const id of c.variableIds) {
    const v = await figma.variables.getVariableByIdAsync(id);
    if (v && (!V[v.name] || !v.hiddenFromPublishing)) V[v.name] = v;
  }
  const S = {};
  for (const s of await figma.getLocalTextStylesAsync()) S[s.name] = s;
  const loaded = new Set();
  async function font(fn) { const k = fn.family + '/' + fn.style; if (!loaded.has(k)) { await figma.loadFontAsync(fn); loaded.add(k); } }
  const need = (name, map, kind) => { if (!map[name]) throw new Error('Unknown ' + kind + ': ' + name); return map[name]; };
  const modeId = m => colorCol.modes.find(x => x.name === m).modeId;

  function paint(node, name) {
    const v = need(name, V, 'variable');
    let fallback = { r: 0.5, g: 0.5, b: 0.5 };
    try { const r = v.resolveForConsumer(node).value; if (r && 'r' in r) fallback = { r: r.r, g: r.g, b: r.b }; } catch (e) {}
    return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: fallback }, 'color', v);
  }
  const k = {
    V, S,
    async generatedPage() {
      let p = figma.root.children.find(x => x.name === '10 · Generated');
      if (!p) { p = figma.createPage(); p.name = '10 · Generated'; }
      await figma.setCurrentPageAsync(p);
      return p;
    },
    // Dated request section, stacked below the previous one. Variants go inside, left to right.
    section(name, w, h, gap = 160) {
      const page = figma.currentPage;
      const existing = page.children.find(n => n.type === 'SECTION' && n.name === name);
      if (existing) return existing;
      let y = 0; for (const n of page.children) y = Math.max(y, n.y + n.height + 240);
      const s = figma.createSection(); s.name = name;
      s.x = 0; s.y = y; s.resizeWithoutConstraints(gap + 3 * (w + gap), h + 2 * gap + 80);
      page.appendChild(s);
      return s;
    },
    variant(section, name, w, h, index, mode = 'Dark', gap = 160) {
      const f = figma.createFrame(); f.name = name; f.resize(w, h); f.clipsContent = true;
      section.appendChild(f); f.x = gap + index * (w + gap); f.y = gap + 40;
      f.setExplicitVariableModeForCollection(colorCol, modeId(mode));
      f.fills = [paint(f, 'color/bg/canvas')];
      return f;
    },
    mode(node, mode) { node.setExplicitVariableModeForCollection(colorCol, modeId(mode)); },
    fill(node, name) { node.fills = [paint(node, name)]; return node; },
    stroke(node, name, weight = 'stroke/hairline') {
      node.strokes = [paint(node, name)];
      if ('setBoundVariable' in node && V[weight]) node.setBoundVariable('strokeWeight', V[weight]);
      return node;
    },
    bind(node, field, name) { node.setBoundVariable(field, need(name, V, 'variable')); return node; },
    pad(node, all) { for (const f of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft']) k.bind(node, f, all); return node; },
    rect(parent, color, { x = 0, y = 0, w = 100, h = 100, name = 'Block', radius } = {}) {
      const r = figma.createRectangle(); r.name = name; parent.appendChild(r);
      r.resize(w, h); r.x = x; r.y = y; k.fill(r, color);
      if (radius) for (const c of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) k.bind(r, c, radius);
      return r;
    },
    // Text with a library text style + bound color. width → fixed width, height grows
    // (stays FIXED inside auto-layout; set t.layoutSizingHorizontal = 'FILL' yourself if wanted).
    async text(parent, style, chars, { color = 'color/text/primary', width, x, y, name, align } = {}) {
      const st = need(style, S, 'text style'); await font(st.fontName);
      const t = figma.createText(); parent.appendChild(t);
      await t.setTextStyleIdAsync(st.id);
      t.characters = chars; t.name = name || style + ' · ' + chars.slice(0, 24);
      t.fills = [paint(t, color)];
      if (align) t.textAlignHorizontal = align;
      if (width) { t.textAutoResize = 'HEIGHT'; t.resize(width, t.height); }
      if (x !== undefined) t.x = x; if (y !== undefined) t.y = y;
      return t;
    },
    // Recolor a character range (e.g. one highlight word) with another color token.
    rangeColor(t, start, end, color) { t.setRangeFills(start, end, [paint(t, color)]); },
    // Vertical / horizontal auto-layout stack with a spacing token gap (null = 0).
    stack(parent, dir = 'VERTICAL', gap = 'spacing/md', { x, y, width, name = 'Stack' } = {}) {
      const s = figma.createAutoLayout(dir); s.name = name; s.fills = []; parent.appendChild(s);
      if (gap) k.bind(s, 'itemSpacing', gap); // null → gap 0, unbound
      if (width) { s.resize(width, s.height); s.counterAxisSizingMode = 'FIXED'; if (dir === 'HORIZONTAL') { s.primaryAxisSizingMode = 'FIXED'; s.counterAxisSizingMode = 'AUTO'; } }
      if (x !== undefined) s.x = x; if (y !== undefined) s.y = y;
      return s;
    },
    // Instance of a library component by node id (from catalog/components.json).
    // variant: { Prop: 'Value' } for sets; text: { 'Label#12:0': '...' } (full property keys).
    async inst(parent, id, { variant, text, bool, x, y, w, h, scale, name, rotation } = {}) {
      const node = await figma.getNodeByIdAsync(id);
      if (!node) throw new Error('No component ' + id);
      let comp = node;
      if (node.type === 'COMPONENT_SET') {
        comp = node.defaultVariant;
        if (variant) {
          const want = Object.entries(variant);
          comp = node.children.find(c => want.every(([p, v]) => c.variantProperties && c.variantProperties[p] === v));
          if (!comp) throw new Error('No variant ' + JSON.stringify(variant) + ' in ' + node.name);
        }
      }
      const i = comp.createInstance(); parent.appendChild(i);
      if (text || bool) {
        for (const t of i.findAllWithCriteria({ types: ['TEXT'] })) for (const s of t.getStyledTextSegments(['fontName'])) await font(s.fontName);
        i.setProperties({ ...(text || {}), ...(bool || {}) });
      }
      if (scale) i.rescale(scale);
      if (w && h) i.resize(w, h);
      if (name) i.name = name;
      if (rotation) i.rotation = rotation;
      if (x !== undefined) i.x = x; if (y !== undefined) i.y = y;
      return i;
    },
    // Text props of a NESTED instance (e.g. the Eyebrow inside Stat block, the Button inside Card).
    // name = the nested main component's set name ('Eyebrow') or component name; props by prefix: { Label: '...' }.
    async nested(instance, name, props) {
      const n = instance.findAllWithCriteria({ types: ['INSTANCE'] }).find(x => {
        const m = x.mainComponent; return m && ((m.parent && m.parent.type === 'COMPONENT_SET' && m.parent.name === name) || m.name === name);
      });
      if (!n) throw new Error('No nested ' + name);
      for (const t of n.findAllWithCriteria({ types: ['TEXT'] })) for (const s of t.getStyledTextSegments(['fontName'])) await font(s.fontName);
      const set = {};
      for (const [p, v] of Object.entries(props)) { const key = Object.keys(n.componentProperties).find(k => k.split('#')[0] === p); if (!key) throw new Error(name + ' has no prop ' + p); set[key] = v; }
      n.setProperties(set); return n;
    },
    // Set characters on a text layer inside an instance that has no text property.
    async setText(textNode, chars) {
      for (const s of textNode.getStyledTextSegments(['fontName'])) await font(s.fontName);
      textNode.characters = chars;
    }
  };
  return k;
}
