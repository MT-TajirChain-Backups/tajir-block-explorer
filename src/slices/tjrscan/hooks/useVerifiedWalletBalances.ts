// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { TjrTokenBalancesResponse } from 'src/slices/tjrscan/types/tjrTokenBalances';

import {
  VERIFIED_AS_OF,
  VERIFIED_WALLETS,
  type VerifiedWallet,
} from 'src/slices/tjrscan/config/verifiedWallets';

import config from 'src/config';

type State = {
  isLoading: boolean;
  isLive: boolean;
  asOf: string;
  balances: Record<string, number>;
  error?: string;
};

const staticBalances = (): Record<string, number> =>
  Object.fromEntries(
    VERIFIED_WALLETS.map((wallet) => [ wallet.address.toLowerCase(), wallet.amount ]),
  );

const zeroBalances = (): Record<string, number> =>
  Object.fromEntries(
    VERIFIED_WALLETS.map((wallet) => [ wallet.address.toLowerCase(), 0 ]),
  );

export function getWalletLiveAmount(
  wallet: VerifiedWallet,
  balances: Record<string, number> | undefined,
): number {
  const live = balances?.[ wallet.address.toLowerCase() ];
  return live !== undefined ? live : wallet.amount;
}

/**
 * On mainnet, requests `/api/tjr-token-balances` (server reads env) and
 * falls back to the Ethereum snapshot. On testnet the allocation wallets
 * are not on this chain, so every balance stays 0 and the request is skipped.
 */
export default function useVerifiedWalletBalances() {
  const enabled = config.features.verifiedWallets.isEnabled;
  const isTestnet = config.chain.isTestnet;
  const [ state, setState ] = React.useState<State>(() => ({
    isLoading: enabled && !isTestnet,
    isLive: false,
    asOf: VERIFIED_AS_OF,
    balances: isTestnet ? zeroBalances() : staticBalances(),
  }));

  React.useEffect(() => {
    if (!enabled || isTestnet) {
      setState({
        isLoading: false,
        isLive: false,
        asOf: VERIFIED_AS_OF,
        balances: isTestnet ? zeroBalances() : staticBalances(),
      });
      return;
    }

    const controller = new AbortController();

    (async() => {
      try {
        const res = await fetch('/api/tjr-token-balances', { signal: controller.signal });
        const data = await res.json() as TjrTokenBalancesResponse & { error?: string };

        if (!res.ok || data.error || !data.balances || Object.keys(data.balances).length === 0) {
          setState({
            isLoading: false,
            isLive: false,
            asOf: VERIFIED_AS_OF,
            balances: staticBalances(),
            error: data.error || `HTTP ${ res.status }`,
          });
          return;
        }

        setState({
          isLoading: false,
          isLive: true,
          asOf: data.asOf || new Date().toISOString().slice(0, 10),
          balances: data.balances,
        });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        setState({
          isLoading: false,
          isLive: false,
          asOf: VERIFIED_AS_OF,
          balances: staticBalances(),
          error: error instanceof Error ? error.message : 'Fetch failed',
        });
      }
    })();

    return () => controller.abort();
  }, [ enabled, isTestnet ]);

  return state;
}
