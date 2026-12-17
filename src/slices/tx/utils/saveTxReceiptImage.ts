// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import BigNumber from 'bignumber.js';

import type { schemas } from '@blockscout/api-types';

import getAddressName from 'src/slices/address/utils/get-address-name';
import { currencyUnits } from 'src/slices/chain/units';

import config from 'src/config';

type TxData = schemas['TransactionResponse'];

function formatNative(value: string | number | undefined | null, maxDp = 8) {
  const decimals = config.chain.currency.decimals;
  const bn = new BigNumber(value || 0).div(new BigNumber(10).pow(decimals));
  if (!bn.isFinite() || bn.isZero()) {
    return '0';
  }
  if (bn.lt(new BigNumber(10).pow(-maxDp))) {
    return `<0.${ '0'.repeat(maxDp - 1) }1`;
  }
  if (bn.lt(1)) {
    return bn.dp(maxDp, BigNumber.ROUND_DOWN).toFormat();
  }
  return bn.dp(4, BigNumber.ROUND_DOWN).toFormat();
}

function partyText(address?: { hash: string; name?: string | null; ens_domain_name?: string | null; metadata?: schemas['Address']['metadata'] } | null) {
  if (!address?.hash) {
    return '—';
  }
  // Prefer a human name when present; otherwise always show the full hash.
  return getAddressName(address) || address.hash;
}

function statusLabel(data: TxData) {
  if (data.status === null) {
    return 'Pending';
  }
  return data.status === 'ok' ? 'Success' : 'Failed';
}

function statusColor(data: TxData) {
  if (data.status === null) {
    return '#56625e';
  }
  return data.status === 'ok' ? '#0c8556' : '#b93a2b';
}

function brandName() {
  const raw = config.app.nameLatest || 'TJRscan';
  return raw.replace(/\s+Testnet$/i, '').trim() || 'TJRscan';
}

/** Prefer a PNG/JPG raster for canvas; Cloudinary SVGs often look jagged. */
function logoCandidates(): Array<string> {
  const icon = config.chain.icon['default'];
  const logo = config.chain.logo['default'];
  const out: Array<string> = [];

  const asPng = (url?: string | null) => {
    if (!url) {
      return;
    }
    if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
      out.push(url.replace('/upload/', '/upload/f_png,w_256,h_256,c_pad,b_white/'));
    }
    out.push(url);
  };

  asPng(icon);
  asPng(logo);
  return [ ...new Set(out) ];
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function loadFirstLogo(): Promise<HTMLImageElement | null> {
  for (const src of logoCandidates()) {
    const img = await loadImage(src);
    if (img) {
      return img;
    }
  }
  return null;
}

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.rect(x, y, w, h);
  }
  ctx.fill();
}

function wrapMono(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): Array<string> {
  const lines: Array<string> = [];
  let remaining = text;
  while (remaining.length) {
    let cut = remaining.length;
    while (cut > 1 && ctx.measureText(remaining.slice(0, cut)).width > maxWidth) {
      cut -= 1;
    }
    // Prefer breaking after a chunk of hex chars
    if (cut < remaining.length && cut > 12) {
      const nice = Math.floor(cut / 2) * 2;
      cut = Math.max(12, nice);
    }
    lines.push(remaining.slice(0, cut));
    remaining = remaining.slice(cut);
  }
  return lines;
}

/**
 * Canvas receipt image inspired by tjrscan-frontend saveReceipt().
 * No bottom URL line. Amount shown once (large). Full From/To/Tx hash (wrapped).
 */
export async function saveTxReceiptImage(data: TxData): Promise<void> {
  await (document.fonts?.ready ?? Promise.resolve());

  const W = 1080;
  const PAD_X = 130;
  const CARD_X = 70;
  const CARD_W = W - 140;
  const contentMax = CARD_W - (PAD_X - CARD_X) * 2;

  const brand = brandName();
  const symbol = currencyUnits.ether;
  const amountText = `${ formatNative(data.value) } ${ symbol }`;
  const feeText = `${ formatNative(data.fee?.value, 8) } ${ symbol }`;
  const to = data.to ?? data.created_contract;
  const when = data.timestamp ?
    `${ new Date(data.timestamp).toISOString().slice(0, 16).replace('T', ' ') } UTC` :
    'Pending';

  const fromText = partyText(data.from);
  const toText = partyText(to);
  const isHexParty = (v: string) => /^0x[a-fA-F0-9]{40}$/.test(v);

  const rows: Array<[ string, string, boolean ]> = [
    [ 'From', fromText, isHexParty(fromText) ],
    [ 'To', toText, isHexParty(toText) ],
    [ 'When', when, false ],
    [ 'Fee', feeText, false ],
    [ 'Tx hash', data.hash, true ],
  ];

  // Measure content height first with an offscreen context
  const measure = document.createElement('canvas').getContext('2d');
  if (!measure) {
    throw new Error('Canvas unavailable');
  }

  const font = '"Montserrat","IBM Plex Sans Arabic",system-ui,sans-serif';
  const VALUE_FONT = `600 28px ${ font }`;
  const LABEL_FONT = `600 26px ${ font }`;

  let yProbe = 420;
  yProbe += 96; // amount block
  rows.forEach(([ , value, wrap ]) => {
    yProbe += 42; // label
    measure.font = VALUE_FONT;
    const lines = wrap ? wrapMono(measure, value, contentMax) : [ value ];
    yProbe += lines.length * 38;
    yProbe += 36;
  });
  yProbe += 48; // bottom padding inside card

  const cardTop = 150;
  const cardBottomPad = 70;
  const cardH = Math.max(900, yProbe - cardTop + cardBottomPad);
  const H = cardTop + cardH + 80;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas unavailable');
  }

  canvas.width = W;
  canvas.height = H;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const logo = await loadFirstLogo();

  // Soft cream → mint background
  const gradient = ctx.createLinearGradient(0, 0, W, H);
  gradient.addColorStop(0, '#f7f3e3');
  gradient.addColorStop(1, '#e3f1ec');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);

  // Soft card shadow
  ctx.fillStyle = 'rgba(14, 30, 25, 0.08)';
  drawRoundRect(ctx, CARD_X + 6, cardTop + 10, CARD_W, cardH, 36);

  // White receipt card
  ctx.fillStyle = '#ffffff';
  drawRoundRect(ctx, CARD_X, cardTop, CARD_W, cardH, 36);

  const X = PAD_X;

  const line = (txt: string, y: number, fontSpec: string, color: string) => {
    ctx.font = fontSpec;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.direction = 'ltr';
    ctx.fillText(txt, X, y);
  };

  // Brand header (above card)
  if (logo) {
    // Circular clip for logo
    ctx.save();
    ctx.beginPath();
    ctx.arc(150, 88, 36, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(logo, 114, 52, 72, 72);
    ctx.restore();
  }
  ctx.font = `700 44px ${ font }`;
  ctx.fillStyle = '#0c1412';
  ctx.textAlign = 'left';
  ctx.fillText(brand, logo ? 210 : X, 104);

  // Inside card
  line('Receipt', 250, `600 32px ${ font }`, '#56625e');

  // Status stamp + label (label starts clear of the circle)
  const stColor = statusColor(data);
  const stampCx = X + 24;
  const stampCy = 318;
  const stampR = 24;

  if (data.status === 'ok') {
    ctx.fillStyle = 'rgba(12, 133, 86, 0.12)';
  } else if (data.status === 'error') {
    ctx.fillStyle = 'rgba(185, 58, 43, 0.12)';
  } else {
    ctx.fillStyle = 'rgba(86, 98, 94, 0.12)';
  }
  ctx.beginPath();
  ctx.arc(stampCx, stampCy, stampR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = stColor;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (data.status === 'ok') {
    ctx.beginPath();
    ctx.moveTo(stampCx - 10, stampCy);
    ctx.lineTo(stampCx - 2, stampCy + 8);
    ctx.lineTo(stampCx + 12, stampCy - 8);
    ctx.stroke();
  } else if (data.status === 'error') {
    ctx.beginPath();
    ctx.moveTo(stampCx - 8, stampCy - 8);
    ctx.lineTo(stampCx + 8, stampCy + 8);
    ctx.moveTo(stampCx + 8, stampCy - 8);
    ctx.lineTo(stampCx - 8, stampCy + 8);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(stampCx, stampCy, 8, -Math.PI / 2, Math.PI);
    ctx.stroke();
  }

  ctx.font = `700 42px ${ font }`;
  ctx.fillStyle = stColor;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(statusLabel(data), stampCx + stampR + 16, stampCy);
  ctx.textBaseline = 'alphabetic';

  // Large amount once
  let y = 420;
  line(amountText, y, `700 76px ${ font }`, '#0c1412');
  y += 88;

  // Divider
  ctx.strokeStyle = 'rgba(12, 20, 18, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X, y);
  ctx.lineTo(X + contentMax, y);
  ctx.stroke();
  y += 48;

  rows.forEach(([ label, value, wrap ]) => {
    line(label, y, LABEL_FONT, '#56625e');
    y += 40;
    ctx.font = VALUE_FONT;
    ctx.fillStyle = '#0c1412';
    const lines = wrap ? wrapMono(ctx, value, contentMax) : [ value ];
    lines.forEach((ln) => {
      ctx.fillText(ln, X, y);
      y += 36;
    });
    y += 28;
  });

  await new Promise<void>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Could not create image'));
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tjrscan-receipt-${ data.hash.slice(2, 10) }.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      resolve();
    }, 'image/png');
  });
}
