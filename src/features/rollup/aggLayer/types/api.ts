// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

export type ZkEvmL2DepositsItem = {
  block_number: number;
  index: number;
  l1_transaction_hash: string;
  l2_transaction_hash: string | null;
  timestamp: string;
  value: string;
  symbol: string;
};

export type ZkEvmL2DepositsResponse = {
  items: Array<ZkEvmL2DepositsItem>;
  next_page_params: {
    items_count: number;
    index: number;
  };
};

export type ZkEvmL2WithdrawalsItem = {
  block_number: number;
  index: number;
  l1_transaction_hash: string | null;
  l2_transaction_hash: string;
  timestamp: string;
  value: string;
  symbol: string;
};

export type ZkEvmL2WithdrawalsResponse = {
  items: Array<ZkEvmL2WithdrawalsItem>;
  next_page_params: {
    items_count: number;
    index: number;
  };
};
