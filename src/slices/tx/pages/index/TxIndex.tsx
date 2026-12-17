// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import LatestTxRow from 'src/slices/home/pages/index/txs/LatestTxRow';
import { getTokenTransfersStub } from 'src/slices/token-transfer/stubs';
import { TX_ITEM } from 'src/slices/tx/stubs/tx';

import { useLocale } from 'src/shared/i18n/LocaleProvider';
import Pagination from 'src/shared/pagination/Pagination';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { generateListStub } from 'src/shared/pagination/utils';

import TxsTransferRow from './TxsTransferRow';

type Feed = 'all' | 'token';

function isSystemTx(tx: { transaction_types?: Array<string> | null }) {
  const types = tx.transaction_types ?? [];
  return types.includes('op_stack_l1_attributes_transaction') || types.includes('op_stack_post_exec_transaction');
}

const TXS_PLACEHOLDER = generateListStub<'core:txs'>(TX_ITEM, 50, { next_page_params: {
  block_number: 9005713,
  index: 5,
  items_count: 50,
  filter: 'validated',
} });

const TRANSFERS_PLACEHOLDER = getTokenTransfersStub();

const chipProps = {
  fontSize: '13px',
  fontWeight: 500,
  px: '12px',
  py: '5px',
  borderRadius: '8px',
  borderWidth: '1px',
  lineHeight: '1.3',
} as const;

const Transactions = () => {
  const { t, isRtl } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const [ filter, setFilter ] = React.useState<Feed>('all');
  const [ hideSystem, setHideSystem ] = React.useState(false);
  const showTransfers = !isAdvanced || filter === 'token';

  const txsQuery = useApiPaginatedQuery({
    resourceName: 'core:txs',
    queryParams: { filter: 'validated' },
    options: {
      enabled: !showTransfers,
      placeholderData: TXS_PLACEHOLDER,
    },
  });

  const transfersQuery = useApiPaginatedQuery({
    resourceName: 'core:token_transfers_all',
    options: {
      enabled: showTransfers,
      placeholderData: TRANSFERS_PLACEHOLDER,
    },
  });

  const query = showTransfers ? transfersQuery : txsQuery;
  const txs = txsQuery.data?.items ?? [];
  const visibleTxCount = hideSystem ? txs.filter((tx) => !isSystemTx(tx)).length : txs.length;
  const transfers = transfersQuery.data?.items ?? [];
  const isLoading = query.isPlaceholderData || query.isPending;
  const showEmptyTxs = !showTransfers && !isLoading && visibleTxCount === 0;
  const showEmptyTransfers = showTransfers && !isLoading && transfers.length === 0;

  const choose = React.useCallback((next: Feed) => {
    setFilter(next);
    txsQuery.pagination.resetPage();
    transfersQuery.pagination.resetPage();
  }, [ transfersQuery.pagination, txsQuery.pagination ]);
  const showAll = React.useCallback(() => choose('all'), [ choose ]);
  const showToken = React.useCallback(() => choose('token'), [ choose ]);
  const toggleHideSystem = React.useCallback(() => {
    setHideSystem((value) => !value);
  }, []);
  const retry = React.useCallback(() => {
    query.refetch();
  }, [ query ]);

  return (
    <Box maxW="1200px" mx="auto" w="100%">
      <Box pb="2px" display="grid" gap="4px" textAlign="start">
        <Text
          as="h1"
          fontSize="1.45rem"
          fontWeight={ 600 }
          lineHeight="1.25"
          letterSpacing={ isRtl ? 0 : '-0.01em' }
        >
          { t('txs') }
        </Text>
        <Text fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }} maxW="90ch" lineHeight="1.55">
          { isAdvanced ? t('txsP') : t('txsPS') }
        </Text>
      </Box>

      <Box py="14px">
        <ContentCard p={ 0 } overflow="hidden">
          { isAdvanced && (
            <Flex
              alignItems="center"
              justifyContent="space-between"
              gap={ 3 }
              px="16px"
              py="12px"
              borderBottomWidth="1px"
              borderColor="border.divider"
              flexWrap="wrap"
            >
              <Flex gap="8px" flexWrap="wrap">
                <Box
                  as="button"
                  { ...chipProps }
                  aria-pressed={ filter === 'all' }
                  bg={ filter === 'all' ? '#F3CD52' : { _light: '#ffffff', _dark: 'transparent' } }
                  color={ filter === 'all' ? '#1a1503' : { _light: '#0c1412', _dark: '#e7eeeb' } }
                  borderColor={ filter === 'all' ? 'transparent' : 'border.divider' }
                  onClick={ showAll }
                >
                  { t('allAct') }
                </Box>
                <Box
                  as="button"
                  { ...chipProps }
                  aria-pressed={ filter === 'token' }
                  bg={ filter === 'token' ? '#F3CD52' : { _light: '#ffffff', _dark: 'transparent' } }
                  color={ filter === 'token' ? '#1a1503' : { _light: '#0c1412', _dark: '#e7eeeb' } }
                  borderColor={ filter === 'token' ? 'transparent' : 'border.divider' }
                  onClick={ showToken }
                >
                  { t('tokTr') }
                </Box>
              </Flex>
              { filter === 'all' && (
                <Flex
                  as="button"
                  alignItems="center"
                  gap={ 2 }
                  fontSize="13.5px"
                  fontWeight={ 600 }
                  color="text.secondary"
                  aria-pressed={ hideSystem }
                  cursor="pointer"
                  onClick={ toggleHideSystem }
                >
                  <Box
                    w="36px"
                    h="21px"
                    borderRadius="full"
                    borderWidth="1px"
                    borderColor={ hideSystem ? 'green.500' : 'border.divider' }
                    bg={ hideSystem ? { _light: 'green.50', _dark: 'whiteAlpha.200' } : { _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' } }
                    position="relative"
                  >
                    <Box
                      position="absolute"
                      top="2px"
                      left={ hideSystem ? '17px' : '2px' }
                      boxSize="15px"
                      borderRadius="full"
                      bg={ hideSystem ? 'green.600' : 'text.secondary' }
                    />
                  </Box>
                  { t('hideSys') }
                </Flex>
              ) }
            </Flex>
          ) }

          { query.isError && (
            <Flex direction="column" alignItems="center" gap={ 3 } py="38px" px="16px">
              <Text color="text.secondary" fontSize="14px">{ t('errH') }</Text>
              <Box
                as="button"
                { ...chipProps }
                borderColor="border.divider"
                onClick={ retry }
              >
                { t('retry') }
              </Box>
            </Flex>
          ) }

          { !query.isError && showTransfers && transfers.map((item, index) => (
            <TxsTransferRow
              key={ `${ item.transaction_hash }-${ item.log_index }-${ index }` }
              item={ item }
              isLoading={ isLoading }
            />
          )) }

          { !query.isError && !showTransfers && txs.map((tx: schemas['Transaction'], index) => (
            <Box key={ `${ tx.hash }-${ index }` } display={ hideSystem && isSystemTx(tx) ? 'none' : undefined }>
              <LatestTxRow tx={ tx } isLoading={ isLoading } nameSystem/>
            </Box>
          )) }

          { showEmptyTransfers && (
            <Text py="38px" px="16px" textAlign="center" color="text.secondary" fontSize="14px">
              { t('emptyTr') }
            </Text>
          ) }
          { showEmptyTxs && (
            <Text py="38px" px="16px" textAlign="center" color="text.secondary" fontSize="14px">
              { hideSystem ? t('emptySys') : t('emptyTx') }
            </Text>
          ) }

          { query.pagination.isVisible && (
            <Flex
              justifyContent="flex-end"
              alignItems="center"
              px="16px"
              py="10px"
              borderTopWidth="1px"
              borderColor="rgba(14, 30, 25, 0.10)"
              bg={{ _light: '#eef0ec', _dark: '#101412' }}
            >
              <Pagination { ...query.pagination }/>
            </Flex>
          ) }
        </ContentCard>
      </Box>
    </Box>
  );
};

export default Transactions;
