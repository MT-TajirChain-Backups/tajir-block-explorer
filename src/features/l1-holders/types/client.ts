// SPDX-License-Identifier: LicenseRef-Blockscout

export type L1HolderTokenConfig = {
  address: string;
  symbol?: string;
  name?: string;
};

export type L1TokenTabs = 'token_transfers' | 'holders' | 'contract';
