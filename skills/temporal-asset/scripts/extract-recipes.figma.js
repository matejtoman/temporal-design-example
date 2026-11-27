// Paste into a `use_figma` call (file GnCOLptVmEvva3lS6BU3rT). Reads every Card/Recipe
// instance on 08 · Applications (10:99) and pairs it with the example asset to its left
// (the nearest sibling frame/instance that ends before the card and overlaps it vertically).
const page = await figma.getNodeByIdAsync('10:99');
await figma.setCurrentPageAsync(page);
const cards = page.findAllWithCriteria({ types: ['INSTANCE'] })
  .filter(n => n.mainComponent && /Card\/Recipe/.test(n.mainComponent.parent && n.mainComponent.parent.type === 'COMPONENT_SET' ? n.mainComponent.parent.name : n.mainComponent.name));
const out = [];
for (const c of cards) {
  const props = {};
  for (const [k, v] of Object.entries(c.componentProperties)) if (v.type === 'TEXT') props[k.split('#')[0]] = v.value;
  const cb = c.absoluteBoundingBox;
  let best = null, bestGap = Infinity;
  for (const s of c.parent.children) {
    if (s === c || !s.visible || !s.absoluteBoundingBox) continue;
    if (/Card\/Recipe/.test(s.name)) continue;
    const b = s.absoluteBoundingBox;
    const vOverlap = Math.min(b.y + b.height, cb.y + cb.height) - Math.max(b.y, cb.y);
    const gap = cb.x - (b.x + b.width);
    if (vOverlap > 0 && gap >= -1 && gap < bestGap && b.width > 200) { best = s; bestGap = gap; }
  }
  let board = c.parent; while (board.parent && board.parent.type !== 'PAGE') board = board.parent;
  out.push({ recipe: props, cardId: c.id, board: board.name,
    example: best ? { id: best.id, name: best.name, size: [Math.round(best.width), Math.round(best.height)] } : null });
}
return { count: out.length, recipes: out };
