// Paste into a `use_figma` call (file GnCOLptVmEvva3lS6BU3rT) after replacing PAGE_ID.
// Returns every component set and standalone component on that page, in a compact form
// that scripts/build-catalog.mjs turns into catalog/components.json.
// Run one call per page (02 10:93, 03 10:94, 05 10:96, 06 10:97, 07 10:98), in parallel.
const PAGE_ID = '__PAGE_ID__';
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const nodes = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
  .filter(n => !(n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET'));
const out = [];
for (const n of nodes) {
  let props = {};
  try { props = n.componentPropertyDefinitions || {}; } catch (e) { props = {}; }
  const variants = {}, text = {}, bool = {}, swap = {};
  for (const [k, d] of Object.entries(props)) {
    const name = k.split('#')[0];
    if (d.type === 'VARIANT') variants[name] = d.variantOptions;
    else if (d.type === 'TEXT') text[name] = { key: k, default: String(d.defaultValue).slice(0, 60) };
    else if (d.type === 'BOOLEAN') bool[name] = { key: k, default: d.defaultValue };
    else if (d.type === 'INSTANCE_SWAP') swap[name] = { key: k };
  }
  // Top-level frame the component lives in (for orientation)
  let frame = n.parent; while (frame && frame.parent && frame.parent.type !== 'PAGE') frame = frame.parent;
  const row = {
    name: n.name, type: n.type === 'COMPONENT_SET' ? 'set' : 'component', key: n.key, id: n.id,
    size: [Math.round(n.width), Math.round(n.height)],
    description: (n.description || '').replace(/\s+/g, ' ').trim()
  };
  if (frame && frame !== n && frame.type !== 'PAGE') row.frame = frame.name;
  if (Object.keys(variants).length) row.variants = variants;
  if (Object.keys(text).length) row.text = text;
  if (Object.keys(bool).length) row.bool = bool;
  if (Object.keys(swap).length) row.swap = swap;
  if (n.type === 'COMPONENT_SET') row.defaultVariant = n.defaultVariant ? n.defaultVariant.name : null;
  out.push(row);
}
return { page: { id: page.id, name: page.name }, count: out.length, components: out };
