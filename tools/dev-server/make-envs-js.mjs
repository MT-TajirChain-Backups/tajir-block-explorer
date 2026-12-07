import fs from 'node:fs';

const lines = fs.readFileSync('.env', 'utf8')
  .split(/\r?\n/)
  .filter((l) => l && !l.trim().startsWith('#') && l.startsWith('NEXT_PUBLIC_'));

const body = lines.map((l) => {
  const i = l.indexOf('=');
  const k = l.slice(0, i);
  const v = l.slice(i + 1).replaceAll('\\', '\\\\').replaceAll('"', '\\"');
  return `${k}: "${v}",`;
}).join('\n');

fs.mkdirSync('public/assets', { recursive: true });
fs.writeFileSync('public/assets/envs.js', `window.__envs = {\n${body}\n}\n`);
console.log('wrote public/assets/envs.js with', lines.length, 'keys');
