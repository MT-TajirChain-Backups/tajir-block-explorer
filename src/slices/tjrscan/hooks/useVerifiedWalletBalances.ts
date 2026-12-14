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

export function getWalletLiveAmount(
  wallet: VerifiedWallet,
  balances: Record<string, number> | undefined,
): number {
  const live = balances?.[ wallet.address.toLowerCase() ];
  return live !== undefined ? live : wallet.amount;
}

/**
 * Always requests `/api/tjr-token-balances` (server reads env).
 * Do not gate on client `getTjrTokenAddress()` — browser envs come from
 * `public/assets/envs.js` and may lag behind dotenv.
 */
export default function useVerifiedWalletBalances() {
  const enabled = config.features.verifiedWallets.isEnabled;
  const [ state, setState ] = React.useState<State>(() => ({
    isLoading: enabled,
    isLive: false,
    asOf: VERIFIED_AS_OF,
    balances: staticBalances(),
  }));

  React.useEffect(() => {
    if (!enabled) {
      setState({
        isLoading: false,
        isLive: false,
        asOf: VERIFIED_AS_OF,
        balances: staticBalances(),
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
  }, [ enabled ]);

  return state;
}
