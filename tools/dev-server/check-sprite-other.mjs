import fs from 'node:fs';

const s = fs.readFileSync('public/icons/sprite.svg', 'utf8');
const m = s.match(/<symbol id="navigation\/other"[^>]*>/);
console.log(m ? m[0] : 'NOT FOUND');
