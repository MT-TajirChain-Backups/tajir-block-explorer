import type { ZkEvmL2DepositsItem, ZkEvmL2WithdrawalsItem } from 'src/features/rollup/aggLayer/types/api';

import { TX_HASH } from 'src/slices/tx/stubs/tx';

export const ZKEVM_DEPOSITS_ITEM: ZkEvmL2DepositsItem = {
  block_number: 19674901,
  index: 181920,
  l1_transaction_hash: TX_HASH,
  l2_transaction_hash: TX_HASH,
  symbol: 'ETH',
  timestamp: '2023-06-01T14:46:48.000000Z',
  value: '0.13040262',
};

export const ZKEVM_WITHDRAWALS_ITEM: ZkEvmL2WithdrawalsItem = {
  block_number: 11692968,
  index: 47003,
  l1_transaction_hash: TX_HASH,
  l2_transaction_hash: TX_HASH,
  symbol: 'ETH',
  timestamp: '2024-04-17T08:51:58.000000Z',
  value: '110.35',
};
