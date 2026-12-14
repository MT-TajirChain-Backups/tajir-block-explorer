// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

export type TjrTokenBalancesResponse = {
  tokenAddress: string;
  decimals: number;
  asOf: string;
  balances: Record<string, number>;
  error?: string;
};
