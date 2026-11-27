// Run with: node figma-plugins/contrast-check/test.js
const assert = require('assert');
const { contrastRatio, requiredRatio, blend, toHex } = require('./core.js');

const hex = (h) => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const near = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} != ${b}`);

near(contrastRatio(hex('#FFFFFF'), hex('#000000')), 21);
near(contrastRatio(hex('#777777'), hex('#FFFFFF')), 4.48); // classic just-fails-AA grey
// Brand pairs
assert.ok(contrastRatio(hex('#CFFF0D'), hex('#1F203F')) > 13);    // lime on deep space: great
assert.ok(contrastRatio(hex('#CFFF0D'), hex('#F7FAFA')) < 1.2);   // lime on white: never for text
assert.ok(contrastRatio(hex('#1F203F'), hex('#434CE7')) < 3);     // deep space on Neptune blue: fails
assert.ok(contrastRatio(hex('#F7FAFA'), hex('#434CE7')) >= 4.5);  // white on Neptune blue: passes

assert.strictEqual(requiredRatio(16, 400, 'AA'), 4.5);
assert.strictEqual(requiredRatio(24, 400, 'AA'), 3);
assert.strictEqual(requiredRatio(19, 700, 'AA'), 3);
assert.strictEqual(requiredRatio(19, 400, 'AA'), 4.5);
assert.strictEqual(requiredRatio(16, 400, 'AAA'), 7);

assert.strictEqual(toHex(blend(hex('#FFFFFF'), 0.5, hex('#000000'))), '#808080');

console.log('ok: contrast core checks passed');
