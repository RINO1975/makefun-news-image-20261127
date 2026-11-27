// The rendered front page is the complete, immutable runtime asset.
const { readFileSync, mkdirSync, writeFileSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { createHash } = require('node:crypto');
const { strict: assert } = require('node:assert');

const expectedSha256 = 'f0d2a873a49ef9ffb86187cabce16516be937dfb383cb6bf1f4cd515b709c791';
const bytes = readFileSync(join(__dirname, 'entry.png'));
assert(bytes.length >= 33 && bytes.length <= 1048576, 'PNG size is outside permitted bounds');
assert(bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), 'Invalid PNG signature');
assert(bytes.readUInt32BE(8) === 13 && bytes.toString('ascii', 12, 16) === 'IHDR', 'Missing PNG IHDR');
assert(bytes.subarray(-12).equals(Buffer.from([0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130])), 'Missing PNG IEND');
assert(bytes.readUInt32BE(16) === 1024 && bytes.readUInt32BE(20) === 1024, 'Expected a 1024 × 1024 image');
assert(createHash('sha256').update(bytes).digest('hex') === expectedSha256, 'Image SHA-256 mismatch');
// The destination is the sole environment input; the payload is never regenerated.
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, 'entry.png'), bytes);
console.log(`Wrote ${bytes.length} verified PNG bytes`);
