#!/usr/bin/env node
// Builds skills/temporal-asset/catalog/*.json from raw Figma extracts.
//
// 1. Run scripts/extract-components.figma.js once per library page (replace __PAGE_ID__),
//    and scripts/extract-recipes.figma.js once, through the Figma MCP `use_figma` tool.
// 2. Save each JSON return value into one folder: 02.json 03.json 05.json 06.json 07.json recipes.json
// 3. node skills/temporal-asset/scripts/build-catalog.mjs <that folder>
//
// formats.json is written from the FORMATS table below (source: docs/build-brief.md + page 08 recipes).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const catalogDir = path.join(here, '..', 'catalog');
const rawDir = process.argv[2];
if (!rawDir) { console.error('usage: build-catalog.mjs <raw-dir>'); process.exit(1); }

const FILE_KEY = 'GnCOLptVmEvva3lS6BU3rT';
const LIBRARY_PAGES = ['02', '03', '05', '06', '07'];

const decode = s => typeof s !== 'string' ? s : s
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const deepDecode = v => Array.isArray(v) ? v.map(deepDecode)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepDecode(x)]))
  : decode(decode(v)); // some descriptions are double-escaped
const link = id => `https://www.figma.com/design/${FILE_KEY}/Temporal-Design-System?node-id=${id.replace(':', '-')}`;
const read = f => JSON.parse(fs.readFileSync(path.join(rawDir, f), 'utf8'));
const write = (f, data) => {
  fs.writeFileSync(path.join(catalogDir, f), JSON.stringify(data, null, 2) + '\n');
  console.log('wrote', path.join('catalog', f));
};
const generated = new Date().toISOString().slice(0, 10);

// ---------- components.json ----------
const components = [];
const pages = [];
for (const p of LIBRARY_PAGES) {
  const raw = deepDecode(read(`${p}.json`));
  pages.push({ id: raw.page.id, name: raw.page.name, count: raw.components.length });
  for (const c of raw.components) {
    if (/^DEPRECATED/.test(c.name)) continue; // retired components stay out of the catalog (docs/dos-and-donts.md, Deprecated)
    components.push({
      name: c.name,
      type: c.type, // 'set' → importComponentSetByKeyAsync / getNodeByIdAsync, 'component' → single
      page: raw.page.name,
      pageId: raw.page.id,
      id: c.id,
      key: c.key,
      size: c.size,
      frame: c.frame,
      deprecated: c.name.startsWith('_Deprecated') || undefined,
      description: c.description,
      variants: c.variants,
      defaultVariant: c.defaultVariant,
      text: c.text,
      bool: c.bool,
      swap: c.swap
    });
  }
}
write('components.json', {
  $generated: generated, fileKey: FILE_KEY,
  usage: 'All components live in this file, so instance them with (await figma.getNodeByIdAsync(id)) — a set needs .children.find(v => v.name === "Prop=Value, ...") or .defaultVariant, then .createInstance(). Set text with instance.setProperties({ [text.<Name>.key]: "copy" }).',
  pages, count: components.length, components
});

// ---------- recipes.json ----------
// Register per recipe (docs/dos-and-donts.md › Two registers). Page 08 shows it as the tag above each
// Card/Recipe; a recipe card may also carry it in its Notes ("Register: Community / DevRel").
const COMMUNITY_RECIPES = new Set(['EV-01', 'EV-02', 'EV-03', 'EV-04', 'EV-05', 'EV-06', 'EV-07', 'BL-03', 'EM-02', 'RG-02']);
const registerOf = (id, notes = '') => /register:\s*community/i.test(notes) || COMMUNITY_RECIPES.has(id) ? 'community' : 'enterprise';
const rawRecipes = deepDecode(read('recipes.json')).recipes;
const recipes = rawRecipes.map(r => {
  const id = (r.recipe.ID || '').replace(/^RECIPE\s*·\s*/, '');
  const fmt = r.recipe.Format || '';
  const m = fmt.match(/(\d{3,4})\s*×\s*(\d{3,4})/);
  return {
    id, title: r.recipe.Title, register: registerOf(id, r.recipe.Notes), board: r.board,
    format: fmt, size: m ? [Number(m[1]), Number(m[2])] : null,
    lead: r.recipe.Lead, grid: r.recipe.Grid, elements: r.recipe.Elements,
    color: r.recipe.Color, type: r.recipe.Type, notes: r.recipe.Notes,
    recipeCardId: r.cardId,
    example: r.example ? { ...r.example, link: link(r.example.id) } : null
  };
}).sort((a, b) => a.id.localeCompare(b.id));
write('recipes.json', {
  $generated: generated, fileKey: FILE_KEY, page: { id: '10:99', name: '08 · Applications' },
  registers: {
    enterprise: 'Default look: calm, one accent, one focal point. Never Ziggy.',
    community: 'Community / DevRel: bolder colour (palette only), bigger accents, collage, playful composition. The only register where Ziggy may appear (approved renders on 04 Foundations › 11 Ziggy only).'
  },
  count: recipes.length, recipes
});

// ---------- formats.json ----------
const FORMATS = [
  { id: 'web-desktop', group: 'Web', name: 'Web page / hero (desktop)', size: [1440, 810], aliases: ['web hero', 'landing hero', 'website'], layoutComponent: 'Layout/Web 1440', margin: 96, recipes: [] },
  { id: 'web-mobile', group: 'Web', name: 'Web (mobile)', size: [390, 844], aliases: ['mobile'], margin: 24, recipes: [] },
  { id: 'slide', group: 'Slides', name: 'Slide 16:9', size: [1920, 1080], aliases: ['slide', 'deck', 'presentation', 'keynote'], layoutComponent: 'Layout/Slides 1920', margin: 128, notes: 'Use Slides/* text styles, never web styles. Min text Slides/Footer 18.', recipes: ['CS-02'] },
  { id: 'social-square', group: 'Social', name: 'Social square', size: [1080, 1080], aliases: ['instagram post', 'square', 'x post', 'social post'], layoutComponent: 'Layout/Social 1080', margin: 96, recipes: ['SO-01', 'SO-05', 'EV-05', 'RG-01', 'RG-02'] },
  { id: 'social-portrait', group: 'Social', name: 'Social portrait 4:5', size: [1080, 1350], aliases: ['instagram portrait', 'linkedin portrait', 'event social', '4:5'], margin: 96, recipes: ['SO-02', 'SO-06', 'EV-04', 'CS-03'] },
  { id: 'social-story', group: 'Social', name: 'Story 9:16', size: [1080, 1920], aliases: ['story', 'reel cover', 'tiktok'], layoutComponent: 'Layout/Social story 1080x1920', margin: 96, safeZone: { top: 220, bottom: 260 }, notes: 'Keep key text out of the top 220 px and bottom 260 px (platform UI).', recipes: ['SO-03', 'EV-06'] },
  { id: 'linkedin', group: 'Social', name: 'LinkedIn / X link card', size: [1200, 627], aliases: ['linkedin banner', 'linkedin post', 'og image', 'twitter card', 'link card'], layoutComponent: 'Layout/LinkedIn 1200x627', margin: 64, recipes: ['SO-04', 'EV-07'] },
  { id: 'event-backdrop', group: 'Events', name: 'Stage backdrop', size: [3000, 2000], buildSize: [1500, 1000], aliases: ['backdrop', 'stage'], margin: 96, notes: 'Build at 50% (1500×1000), export 2× + bleed. Keep the lower 20% clear (stage furniture).', recipes: ['EV-01', 'CS-01'] },
  { id: 'event-badge', group: 'Events', name: 'Attendee badge 4×6 in', size: [600, 900], aliases: ['badge', 'lanyard'], margin: 48, recipes: ['EV-03'] },
  { id: 'event-signage', group: 'Events', name: 'Signage 24×36 in', size: [1200, 1800], aliases: ['signage', 'poster', 'wayfinding'], margin: 96, recipes: ['EV-02'] },
  { id: 'one-pager-letter', group: 'Print', name: 'One-pager US Letter', size: [816, 1056], aliases: ['one-pager', 'one pager', 'datasheet', 'letter'], margin: 48, notes: 'Body never below Body/S (15 px).', recipes: ['OP-01', 'OP-02'] },
  { id: 'one-pager-a4', group: 'Print', name: 'One-pager A4', size: [794, 1123], aliases: ['a4'], margin: 48, notes: 'Body never below Body/S (15 px).', recipes: ['OP-01', 'OP-02'] },
  { id: 'blog-header', group: 'Content', name: 'Blog header 16:9', size: [1600, 900], aliases: ['blog header', 'blog hero', 'article header'], margin: 96, safeZone: { centeredCrop: [1200, 627] }, notes: 'Keep title inside the centered 1200×627 OG crop.', recipes: ['BL-01', 'BL-02', 'BL-03'] },
  { id: 'email-header', group: 'Content', name: 'Email header', size: [1200, 400], aliases: ['email header', 'newsletter header', 'email banner'], margin: 64, notes: 'Renders at 600×200; export 2×. Text ≥ 24 px at 1200 wide so it stays ≥ 12 px in clients.', recipes: ['EM-01', 'EM-02'] }
];
write('formats.json', {
  $generated: generated, source: 'docs/build-brief.md › Formats to design for; recipe mapping from catalog/recipes.json',
  minText: { web: 12, social: 12, slides: 18, print: '6 pt (~8 px)' },
  count: FORMATS.length, formats: FORMATS
});
