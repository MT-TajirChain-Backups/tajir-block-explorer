import fs from 'node:fs';

const env = Object.fromEntries(
  fs.readFileSync('.env', 'utf8')
    .split(/\r?\n/)
    .filter((l) => l && !l.trim().startsWith('#') && l.includes('='))
    .map((l) => {
      const i = l.indexOf('=');
      return [ l.slice(0, i).trim(), l.slice(i + 1).replaceAll('\'', '"') ];
    }),
);

let failed = false;
const required = [
  'NEXT_PUBLIC_APP_HOST',
  'NEXT_PUBLIC_NETWORK_NAME',
  'NEXT_PUBLIC_NETWORK_ID',
  'NEXT_PUBLIC_API_HOST',
  'NEXT_PUBLIC_NETWORK_RPC_URL',
];

for (const k of required) {
  if (!env[k]) {
    console.error('missing', k);
    failed = true;
  }
}

const jsonKeys = {
  NEXT_PUBLIC_HOMEPAGE_HERO_BANNER_CONFIG: (v) => v.text && Array.isArray(v.background),
  NEXT_PUBLIC_COLOR_THEME_OVERRIDES: (v) => typeof v === 'object' && v !== null,
  NEXT_PUBLIC_FEATURED_NETWORKS: (v) => Array.isArray(v) && v.every((n) => n.title && n.url && [ 'Mainnets', 'Testnets', 'Other' ].includes(n.group)),
  NEXT_PUBLIC_FOOTER_LINKS: (v) => Array.isArray(v) && v.every((g) => g.title && Array.isArray(g.links)),
  NEXT_PUBLIC_GAS_REFUEL_PROVIDER_CONFIG: (v) => v.name && v.url_template && !Array.isArray(v),
  NEXT_PUBLIC_HOMEPAGE_CHARTS: (v) => Array.isArray(v),
};

for (const [ k, check ] of Object.entries(jsonKeys)) {
  try {
    const parsed = JSON.parse(env[k]);
    if (!check(parsed)) {
      console.error('shape fail', k);
      failed = true;
    } else {
      console.log('OK', k);
    }
  } catch (error) {
    console.error('json fail', k, error.message);
    failed = true;
  }
}

const omitted = [
  'NEXT_PUBLIC_APP_NAME_LATEST',
  'NEXT_PUBLIC_NETWORK_LABEL_IMAGE',
  'NEXT_PUBLIC_NETWORK_LABEL_TEXT',
  'NEXT_PUBLIC_L1_HOLDERS_ENABLED',
  'NEXT_PUBLIC_ROLLUP_TYPE',
];
for (const k of omitted) {
  if (env[k]) {
    console.error('should be omitted in Phase 1:', k);
    failed = true;
  } else {
    console.log('omitted', k);
  }
}

console.log('PROMOTE', env.NEXT_PUBLIC_PROMOTE_BLOCKSCOUT_IN_TITLE);
console.log('ADS', env.NEXT_PUBLIC_AD_BANNER_PROVIDER);
console.log('THEME', env.NEXT_PUBLIC_COLOR_THEME_DEFAULT);

const assets = [
  'public/assets/bg-hero.png',
  'public/assets/configs/featured_networks.json',
  'public/assets/configs/footer_links.json',
  'public/assets/configs/featured-networks-tajir.json',
  'public/assets/configs/footer-links-tajir.json',
  'public/assets/configs/network_logo.svg',
  'tools/dev-server/.env.tajir_testnet',
];
for (const file of assets) {
  if (!fs.existsSync(file)) {
    console.error('missing file', file);
    failed = true;
  } else {
    console.log('file', file);
  }
}

if (failed) {
  process.exit(1);
}
console.log('Phase 1 env structural checks passed');
