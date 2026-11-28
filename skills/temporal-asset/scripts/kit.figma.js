// Temporal asset kit: helpers pasted at the top of every build `use_figma` call.
// Everything resolves to library tokens: variables (Color, Spacing & Radius), local text
// styles and local components. No raw hex, no new styles, no Texture/Noise effect style.
//
// Default Deck build (docs/style-dna.md), bottom → top:
//   const k = await kit(); await k.generatedPage();
//   const sec = k.section('2026-11-27 · LinkedIn 1200×627 · Durable Execution 101', 1200, 627);
//   const v   = k.variant(sec, 'A · Grid-led · Dark', 1200, 627, 0, 'Dark');   // canvas (night) fill
//   await k.atmosphere(v);                       // Dark: Starfield (rot 180) · Light: Holographic light
//   await k.glow(v, 'cool', { x: 760, y: -300 }); // one corner glow, partly off-canvas
//   await k.nodeField(v);                         // Grid/Node field, right 60%   (or k.floor(v, top))
//   await k.orbit(v, { y: 360 });                 // exactly one Mark/Orbit arc
//   const h = await k.headline(v, 'Headline/H1', ['Durable Execution', '[101]'], { x: 64, y: 180 });
//   ... tags, body, button, logo, Pixel blocks/* ...
//   await k.grain(v);                             // Texture/Grain, full frame, UNDER the content (places itself)
// Headline markup: [word] = lime box (accent/primary + text/on-light), *word* = mint (color/accent/highlight).

async function kit() {
  // Background layers: everything the grain may sit on top of. The first child that doesn't match is content.
  const BACKGROUND_LAYER = /^(Atmosphere\/|Grid\/|Grid · |Mark\/Orbit arc|Orbit arc|Starfield|Glow|Asteroid|Marker|\+$|Perspective floor|Holographic|Background)/;
  const GRAIN_DARK_OPACITY = 1; // The component carries the Dark grain strength (50% of the old values since 2026-11-28); keep the instance at 100%.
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
  const modes = new Map(); // variant frame id → 'Dark' | 'Light'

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
      f.fills = [paint(f, mode === 'Light' ? 'color/bg/deep' : 'color/bg/canvas')];
      modes.set(f.id, mode);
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
    // ---------- Deck look (style-dna.md) ----------
    // Dark: Atmosphere/Starfield rotated 180° (photo planet ends top-right), W × max(1.35H, 0.5625W).
    // Light: Atmosphere/Holographic light scaled to cover, centered.
    async atmosphere(v) {
      const W = v.width, H = v.height;
      if (modes.get(v.id) === 'Light') {
        const i = await k.inst(v, '39:2670', { name: 'Atmosphere/Holographic light' });
        i.rescale(Math.max(W / i.width, H / i.height)); i.x = (W - i.width) / 2; i.y = (H - i.height) / 2; return i;
      }
      const i = await k.inst(v, '39:2639', { name: 'Atmosphere/Starfield' });
      i.resize(W, Math.max(1.35 * H, 0.5625 * W)); i.rotation = 180; i.x = W; i.y = H; return i;
    },
    // kind 'cool' (image, top-right, 0.72×, 60%) or 'warm' (gradient, bottom-left corner, 0.5×, 75%). size = width.
    // Keep glows in corners and off the copy: a warm glow behind body text reads as a stain.
    async glow(v, kind = 'cool', { x, y, size, opacity } = {}) {
      const W = v.width, H = v.height; size = size || Math.round(Math.max(W, H) * (kind === 'warm' ? 0.5 : 0.72));
      const i = await k.inst(v, kind === 'warm' ? '39:2643' : '39:2648', { name: 'Atmosphere/Glow ' + kind });
      i.rescale(size / i.width);
      i.x = x !== undefined ? x : (kind === 'warm' ? -size * 0.55 : W - size * 0.55);
      i.y = y !== undefined ? y : (kind === 'warm' ? H - size * 0.4 : -size * 0.5);
      i.opacity = opacity !== undefined ? opacity : (kind === 'warm' ? 0.75 : 0.6); return i;
    },
    // Grid/Node field: grid on its right 60%. Scales to cover the frame, right/bottom aligned.
    async nodeField(v, { scale, x, y, flip = false } = {}) {
      const W = v.width, H = v.height;
      const i = await k.inst(v, '39:3206', { name: 'Grid/Node field' });
      i.rescale(scale || Math.max(W / 1440, H / 810));
      i.x = x !== undefined ? x : W - i.width; i.y = y !== undefined ? y : H - i.height;
      if (flip) { i.rotation = 0; i.relativeTransform = [[-1, 0, i.x + i.width], [0, 1, i.y]]; }
      return i;
    },
    // Perspective floor: Grid/Horizon plane in a clip frame from y=top down; horizon sits on `top`.
    async floor(v, top) {
      const W = v.width, H = v.height;
      const clip = figma.createFrame(); clip.name = 'Grid/Horizon plane · floor crop'; clip.fills = []; clip.clipsContent = true;
      v.appendChild(clip); clip.resize(W, H - top); clip.x = 0; clip.y = top;
      const i = await k.inst(clip, '12:4672', { name: 'Grid/Horizon plane' });
      i.rescale(1.9 * W / i.width); i.x = -(i.width - W) / 2; i.y = -0.452 * i.height; return clip;
    },
    // Exactly one Mark/Orbit arc, wider than the frame. y = where the arc's top crosses.
    async orbit(v, { x, y, width } = {}) {
      const W = v.width, H = v.height; width = width || 1.45 * W;
      const i = await k.inst(v, '39:2676', { name: 'Mark/Orbit arc' });
      i.resize(width, width / 4); i.x = x !== undefined ? x : -(width - W) / 2; i.y = y !== undefined ? y : H * 0.45; return i;
    },
    // Texture/Grain, full frame, UNDER the content (Q30, 2026-11-28): it sits right above the
    // background layers (atmosphere, glows, grids, orbit, background imagery) and below the first
    // content layer (logo, copy, tags, cards, panels, inputs, pixel blocks), so boxes that hold
    // text stay clean. Safe to call at any point; it places itself. The instance stays at 100%: the component is toned down.
    async grain(v) {
      const light = modes.get(v.id) === 'Light';
      const i = await k.inst(v, '50:2297', { variant: { Mode: light ? 'Light' : 'Dark' }, name: 'Texture/Grain' });
      i.resize(v.width, v.height); i.x = 0; i.y = 0;
      if (!light) i.opacity = GRAIN_DARK_OPACITY;
      const rest = v.children.filter(c => c !== i);
      const at = rest.findIndex(c => !BACKGROUND_LAYER.test(c.name));
      v.insertChild(at < 0 ? rest.length : at, i);
      return i;
    },
    // Headline as auto-layout lines. lines: ['Never lose a', 'workflow *again.*'] or ['Temporal 101', 'in [Go]'].
    // [word] → lime box (keep trailing punctuation inside the brackets), *word* → mint text.
    async headline(parent, style, lines, { color = 'color/text/primary', x, y, name = 'Headline' } = {}) {
      const st = need(style, S, 'text style'); const fs = st.fontSize;
      const gapTok = fs >= 90 ? 'spacing/lg' : fs >= 64 ? 'spacing/md' : fs >= 40 ? 'spacing/sm' : 'spacing/xs';
      const box = k.stack(parent, 'VERTICAL', null, { name }); if (x !== undefined) box.x = x; if (y !== undefined) box.y = y;
      for (const line of lines) {
        const row = k.stack(box, 'HORIZONTAL', gapTok, { name: 'Line' }); row.counterAxisAlignItems = 'CENTER';
        const parts = line.split(/(\[[^\]]+\])/).filter(Boolean);
        for (const part of parts) {
          if (part.startsWith('[')) {
            const hb = k.stack(row, 'HORIZONTAL', null, { name: 'Highlight box' });
            k.bind(hb, 'paddingLeft', fs >= 64 ? 'spacing/sm' : 'spacing/xs'); k.bind(hb, 'paddingRight', fs >= 64 ? 'spacing/sm' : 'spacing/xs');
            k.fill(hb, 'color/accent/primary');
            await k.text(hb, style, part.slice(1, -1), { color: 'color/text/on-light' });
          } else {
            const plain = part.trim(); if (!plain) continue;
            const t = await k.text(row, style, plain.replace(/\*/g, ''), { color });
            let off = 0; const re = /\*([^*]+)\*/g; let m; const clean = plain.replace(/\*/g, '');
            while ((m = re.exec(plain))) { const start = m.index - off; k.rangeColor(t, start, start + m[1].length, 'color/accent/highlight'); off += 2; }
            t.name = clean.slice(0, 30);
          }
        }
      }
      return box;
    },
    // Set characters on a text layer inside an instance that has no text property.
    async setText(textNode, chars) {
      for (const s of textNode.getStyledTextSegments(['fontName'])) await font(s.fontName);
      textNode.characters = chars;
    }
  };
  return k;
}
