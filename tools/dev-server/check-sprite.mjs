import fs from 'node:fs';

const s = fs.readFileSync('public/icons/sprite.svg', 'utf8');
const ids = [ ...s.matchAll(/id="([^"]+)"/g) ].map((m) => m[1]);
const checks = [
  'navigation/tokens',
  'navigation/blockchain',
  'navigation/transactions',
  'navigation/other',
  'arrows/east-mini',
  'block',
  'gas',
];
for (const id of checks) {
  console.log(id, ids.includes(id) ? 'OK' : 'MISSING');
}
console.log('tab-corrupted ids', ids.filter((i) => i.includes('\t')).length);
console.log('total', ids.length);
