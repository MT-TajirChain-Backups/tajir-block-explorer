// SPDX-License-Identifier: LicenseRef-Blockscout

import { useQuery } from '@tanstack/react-query';

import type { paths, schemas } from '@blockscout/api-types';

import {
  fetchL1Token,
  fetchL1TokenCounters,
  fetchL1TokenHolders,
  fetchL1TokenTransfers,
} from 'src/features/l1-holders/api/l1Blockscout';

import config from 'src/config';
import { generateListStub } from 'src/shared/pagination/utils';
import { TOKEN_TRANSFER_ERC_20 } from 'src/slices/token-transfer/stubs';
import { TOKEN_COUNTERS, TOKEN_INFO_ERC_20, getTokenHoldersStub } from 'src/slices/token/stubs';

const isEnabled = config.features.l1Holders.isEnabled;

export function useL1TokenQuery(hash: string | undefined) {
  return useQuery<schemas['Token']>({
    queryKey: [ 'l1-token', hash ],
    queryFn: () => fetchL1Token(hash as string),
    enabled: isEnabled && Boolean(hash),
    placeholderData: TOKEN_INFO_ERC_20,
  });
}

export function useL1TokenCountersQuery(hash: string | undefined, enabled = true) {
  return useQuery<schemas['TokenCountersResponse']>({
    queryKey: [ 'l1-token-counters', hash ],
    queryFn: () => fetchL1TokenCounters(hash as string),
    enabled: isEnabled && Boolean(hash) && enabled,
    placeholderData: TOKEN_COUNTERS,
  });
}

export function useL1TokenHoldersQuery(hash: string | undefined, enabled = true) {
  return useQuery<paths['/api/v2/tokens/{address_hash_param}/holders']['get']>({
    queryKey: [ 'l1-token-holders', hash ],
    queryFn: () => fetchL1TokenHolders(hash as string),
    enabled: isEnabled && Boolean(hash) && enabled,
    placeholderData: getTokenHoldersStub('ERC-20', null),
  });
}

export function useL1TokenTransfersQuery(hash: string | undefined, enabled = true) {
  return useQuery<paths['/api/v2/tokens/{address_hash_param}/transfers']['get']>({
    queryKey: [ 'l1-token-transfers', hash ],
    queryFn: () => fetchL1TokenTransfers(hash as string),
    enabled: isEnabled && Boolean(hash) && enabled,
    placeholderData: generateListStub<'core:token_transfers'>(TOKEN_TRANSFER_ERC_20, 10, {
      next_page_params: {
        block_number: 1,
        index: 1,
        items_count: 10,
      },
    }),
  });
}
