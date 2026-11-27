// Run with: node figma-plugins/font-swap/test.js
const assert = require('assert');
const { parseStyle, pickStyle } = require('./code.js');

// Typical Aeonik desktop styles (Aeonik ships Air/Thin/Light/Regular/Medium/Bold/Black + italics).
const aeonik = ['Air', 'Thin', 'Light', 'Regular', 'Medium', 'Bold', 'Black',
  'Light Italic', 'Regular Italic', 'Medium Italic', 'Bold Italic'];
const inter = ['Thin', 'Extra Light', 'Light', 'Regular', 'Medium', 'Semi Bold', 'Bold', 'Extra Bold', 'Black',
  'Italic', 'Light Italic', 'Medium Italic', 'Bold Italic'];

const cases = [
  // Inter -> Aeonik
  ['Light', aeonik, 'Light'],
  ['Regular', aeonik, 'Regular'],
  ['Medium', aeonik, 'Medium'],
  ['Semi Bold', aeonik, 'Medium'],     // 600 is equidistant to 500/700; first match wins
  ['Extra Light', aeonik, 'Air'],     // 200 is equidistant to Air (100) and Light (300); first in list wins
  ['Italic', aeonik, 'Regular Italic'],
  ['Light Italic', aeonik, 'Light Italic'],
  ['Black', aeonik, 'Black'],
  // Aeonik -> Inter
  ['Air', inter, 'Thin'],
  ['Regular Italic', inter, 'Italic'],
  ['Light', inter, 'Light'],
];

for (const [src, list, want] of cases) {
  assert.strictEqual(pickStyle(src, list), want, `${src} -> expected ${want}, got ${pickStyle(src, list)}`);
}

assert.deepStrictEqual(parseStyle('SemiBold'), { weight: 600, italic: false });
assert.deepStrictEqual(parseStyle('Extra Bold Italic'), { weight: 800, italic: true });
assert.strictEqual(pickStyle('Regular', []), null);

console.log(`ok: ${cases.length + 3} checks passed`);
