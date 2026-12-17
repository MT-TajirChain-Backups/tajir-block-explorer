// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextApiRequest, NextApiResponse } from 'next';

import type { TjrTokenBalancesResponse } from 'src/slices/tjrscan/types/tjrTokenBalances';

import { VERIFIED_WALLETS } from 'src/slices/tjrscan/config/verifiedWallets';
import { ethCallBalanceOf } from 'src/slices/tjrscan/utils/erc20BalanceOf';

import config from 'src/config';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<TjrTokenBalancesResponse | { error: string }>,
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const feature = config.features.verifiedWallets;
  if (!feature.isEnabled) {
    return res.status(404).json({ error: 'Verified wallets are disabled' });
  }

  const { tokenAddress, tokenDecimals: decimals, tokenRpcUrl: rpcUrl } = feature;
  const asOf = new Date().toISOString().slice(0, 10);

  // Allocation wallets are Ethereum mainnet addresses. Do not read them on testnet.
  if (config.chain.isTestnet) {
    const balances = Object.fromEntries(
      VERIFIED_WALLETS.map((wallet) => [ wallet.address.toLowerCase(), 0 ]),
    );
    return res.status(200).json({
      tokenAddress: tokenAddress || '',
      decimals,
      asOf,
      balances,
    });
  }
  if (!tokenAddress) {
    return res.status(503).json({ error: 'NEXT_PUBLIC_TJR_TOKEN_ADDRESS is not configured' });
  }

  try {
    const entries = await Promise.all(
      VERIFIED_WALLETS.map(async(wallet) => {
        const balance = await ethCallBalanceOf({
          rpcUrl,
          tokenAddress,
          holderAddress: wallet.address,
          decimals,
        });
        return [ wallet.address.toLowerCase(), balance ] as const;
      }),
    );

    const balances = Object.fromEntries(entries);

    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(200).json({
      tokenAddress,
      decimals,
      asOf,
      balances,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch balances';
    return res.status(502).json({
      tokenAddress,
      decimals,
      asOf,
      balances: {},
      error: message,
    });
  }
}
