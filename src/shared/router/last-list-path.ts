// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { MessageKey } from 'src/shared/i18n';

import { route } from './routes';

const STORAGE_KEY = 'tjrscan:last-list-path';

/** Detail pages must not overwrite the last list path (e.g. /withdrawals → /block/…). */
const DETAIL_PATH_RE = /^\/(?:tx|block|address|token)(?:\/|$)/;

export function isDetailsPath(path: string): boolean {
  return DETAIL_PATH_RE.test(path.split('?')[0] || '');
}

/** @deprecated use isDetailsPath */
export function isTxDetailsPath(path: string): boolean {
  return isDetailsPath(path);
}

export function rememberListPath(asPath: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  const path = asPath.split('#')[0] || '';
  if (!path || isDetailsPath(path)) {
    return;
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, path);
  } catch {}
}

export function readLastListPath(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const path = window.sessionStorage.getItem(STORAGE_KEY);
    if (!path || isDetailsPath(path)) {
      return null;
    }
    return path;
  } catch {
    return null;
  }
}

export function getListBackHref(fallbackPathname: '/txs' | '/blocks' = '/txs'): string {
  return readLastListPath() || route({ pathname: fallbackPathname });
}

export function getTxBackHref(): string {
  return getListBackHref('/txs');
}

export function getBlockBackHref(): string {
  return getListBackHref('/blocks');
}

export function getListBackLabelKey(path: string): MessageKey {
  const pathname = path.split('?')[0] || '';

  if (pathname === '/withdrawals' || pathname.startsWith('/withdrawals/')) {
    return 'backToWithdrawals';
  }
  if (pathname === '/token-transfers' || pathname.startsWith('/token-transfers/')) {
    return 'backToTokenTransfers';
  }
  if (pathname === '/deposits' || pathname.startsWith('/deposits/')) {
    return 'backToDeposits';
  }
  if (pathname === '/blocks' || pathname.startsWith('/blocks/')) {
    return 'backBl';
  }
  if (pathname === '/tokens' || pathname.startsWith('/tokens/')) {
    return 'backTok';
  }
  if (pathname === '/txs' || pathname.startsWith('/txs/')) {
    return 'backToTxs';
  }

  return 'back';
}

export function getTxBackLabelKey(path: string = getTxBackHref()): MessageKey {
  return getListBackLabelKey(path);
}

export function getBlockBackLabelKey(path: string = getBlockBackHref()): MessageKey {
  return getListBackLabelKey(path);
}
