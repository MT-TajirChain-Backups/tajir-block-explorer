import fs from 'node:fs';
import path from 'node:path';

const envText = fs.readFileSync('.env', 'utf8');
for (const line of envText.split(/\r?\n/)) {
  if (!line || line.trim().startsWith('#')) continue;
  const i = line.indexOf('=');
  if (i < 0) continue;
  const k = line.slice(0, i).trim();
  const v = line.slice(i + 1);
  if (!process.env[k]) process.env[k] = v;
}

const replaceQuotes = (v) => (v ? v.replaceAll('\'', '"') : v);
const parseEnvJson = (env) => {
  try {
    return JSON.parse(env || 'null');
  } catch {
    return null;
  }
};
const parseUrl = (value) => {
  try {
    return new URL(value);
  } catch {
    return undefined;
  }
};

const buildExternalAssetFilePath = (name, value) => {
  const fileName = name.replace(/^NEXT_PUBLIC_/, '').replace(/_URL$/, '').toLowerCase();
  const url = parseUrl(value);
  if (!url) {
    return parseEnvJson(value) ? `/assets/configs/${fileName}.json` : undefined;
  }
  const m = url.pathname.match(/\.([a-z0-9]+)$/i);
  return m ? `/assets/configs/${fileName}.${m[1].toLowerCase()}` : `/assets/configs/${fileName}`;
};

const ASSETS = [
  'NEXT_PUBLIC_NETWORK_LOGO',
  'NEXT_PUBLIC_NETWORK_LOGO_DARK',
  'NEXT_PUBLIC_NETWORK_ICON',
  'NEXT_PUBLIC_NETWORK_ICON_DARK',
  'NEXT_PUBLIC_OG_IMAGE_URL',
  'NEXT_PUBLIC_FEATURED_NETWORKS',
  'NEXT_PUBLIC_FOOTER_LINKS',
];

const outDir = path.resolve('public/assets/configs');
fs.mkdirSync(outDir, { recursive: true });

for (const name of ASSETS) {
  const raw = process.env[name];
  if (!raw) {
    console.log('skip', name);
    continue;
  }
  const value = replaceQuotes(raw);
  const assetPath = buildExternalAssetFilePath(name, value);
  if (!assetPath) {
    console.log('bad', name);
    continue;
  }
  const fileName = path.basename(assetPath);
  const dest = path.join(outDir, fileName);
  const url = parseUrl(value);
  if (url && (url.protocol === 'http:' || url.protocol === 'https:')) {
    const res = await fetch(value);
    if (!res.ok) {
      console.log('fail fetch', name, res.status);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    console.log('saved', name, '->', fileName, buf.length);
  } else if (parseEnvJson(value)) {
    fs.writeFileSync(dest, value);
    console.log('saved json', name, '->', fileName);
  } else {
    console.log('unhandled', name);
  }
}
