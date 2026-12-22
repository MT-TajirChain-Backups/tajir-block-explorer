// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text, chakra } from '@chakra-ui/react';
import React from 'react';

import { BLOCK_ITEM } from 'src/slices/block/stubs/list';
import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import LatestBlocksItem from 'src/slices/home/pages/index/blocks/LatestBlocksItem';
import LatestTxRow from 'src/slices/home/pages/index/txs/LatestTxRow';
import { TX_HASH, TX_ITEM } from 'src/slices/tx/stubs/tx';

import TxnBatchDA from 'src/features/rollup/optimism/components/TxnBatchDA';

import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import throwOnAbsentParamError from 'src/shared/errors/throw-on-absent-param-error';
import throwOnResourceLoadError from 'src/shared/errors/throw-on-resource-load-error';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import Pagination from 'src/shared/pagination/Pagination';
import { generateListStub } from 'src/shared/pagination/utils';
import getQueryParamString from 'src/shared/router/get-query-param-string';
import { route } from 'src/shared/router/routes';
import { useRouter } from 'src/shared/router/useRouter';

import { Link } from 'src/toolkit/chakra/link';
import { Skeleton } from 'src/toolkit/chakra/skeleton';

import OptimisticL2TxnBatchBlobCallData from './OptimisticL2TxnBatchBlobCallData';
import OptimisticL2TxnBatchBlobCelestia from './OptimisticL2TxnBatchBlobCelestia';
import OptimisticL2TxnBatchBlobEigenda from './OptimisticL2TxnBatchBlobEigenda';
import OptimisticL2TxnBatchBlobEip4844 from './OptimisticL2TxnBatchBlobEip4844';
import useBatchQuery from './useBatchQuery';
import useLocalApiPaginatedQuery from './useLocalApiPaginatedQuery';

const BATCH_LIST_PAGE_SIZE = 10;

const BatchNavButton = ({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) => (
  <chakra.button
    type="button"
    px="12px"
    py="5px"
    borderRadius="8px"
    borderWidth="1px"
    borderColor={{ _light: 'rgba(14, 30, 25, 0.16)', _dark: 'rgba(255, 255, 255, 0.16)' }}
    fontSize="13px"
    fontWeight={ 600 }
    cursor={ disabled ? 'default' : 'pointer' }
    opacity={ disabled ? 0.45 : 1 }
    transitionProperty="background-color, border-color, color"
    transitionDuration="fast"
    disabled={ disabled }
    _hover={ disabled ? undefined : {
      bg: { _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' },
      borderColor: { _light: '#0a7861', _dark: '#2cbb9b' },
    } }
    onClick={ onClick }
  >
    { children }
  </chakra.button>
);

const Tile = ({ label, value, isLoading }: { label: string; value: React.ReactNode; isLoading?: boolean }) => (
  <ContentCard px="16px" py="14px" h="100%">
    <Text fontSize="13px" color="text.secondary">{ label }</Text>
    <Skeleton loading={ Boolean(isLoading) } mt="6px" display="block" minH="1.5rem">
      <Box fontSize="1.25rem" fontWeight={ 600 } lineHeight="1.2" fontFamily="heading">
        { value }
      </Box>
    </Skeleton>
  </ContentCard>
);

const OptimisticL2TxnBatch = () => {
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const router = useRouter();
  const number = getQueryParamString(router.query.number);
  const height = getQueryParamString(router.query.height);
  const commitment = getQueryParamString(router.query.commitment);

  const batchQuery = useBatchQuery();
  const batchNumber = batchQuery.data?.number;
  const listResetKey = String(batchNumber ?? number ?? '');
  const txsListRef = React.useRef<HTMLDivElement>(null);
  const blocksListRef = React.useRef<HTMLDivElement>(null);

  const batchTxsQuery = useLocalApiPaginatedQuery({
    resourceName: 'core:optimistic_l2_txn_batch_txs',
    pathParams: { number: String(batchNumber ?? '') },
    queryParams: { items_count: BATCH_LIST_PAGE_SIZE },
    resetKey: listResetKey,
    scrollRef: txsListRef,
    options: {
      enabled: Boolean(!batchQuery.isPlaceholderData && batchNumber),
      placeholderData: generateListStub<'core:optimistic_l2_txn_batch_txs'>(TX_ITEM, BATCH_LIST_PAGE_SIZE, { next_page_params: {
        block_number: 1338932,
        index: 1,
        items_count: BATCH_LIST_PAGE_SIZE,
      } }),
    },
  });

  const batchBlocksQuery = useLocalApiPaginatedQuery({
    resourceName: 'core:optimistic_l2_txn_batch_blocks',
    pathParams: { number: String(batchNumber ?? '') },
    queryParams: { items_count: BATCH_LIST_PAGE_SIZE },
    resetKey: listResetKey,
    scrollRef: blocksListRef,
    options: {
      enabled: Boolean(isAdvanced && !batchQuery.isPlaceholderData && batchNumber),
      placeholderData: generateListStub<'core:optimistic_l2_txn_batch_blocks'>(BLOCK_ITEM, BATCH_LIST_PAGE_SIZE, { next_page_params: {
        batch_number: 1338932,
        items_count: BATCH_LIST_PAGE_SIZE,
      } }),
    },
  });

  throwOnAbsentParamError(number || (height && commitment));
  throwOnResourceLoadError(batchQuery);

  const data = batchQuery.data;
  const isLoading = batchQuery.isPlaceholderData;
  const blocksCount = data?.l2_end_block_number && data?.l2_start_block_number ?
    data.l2_end_block_number - data.l2_start_block_number + 1 :
    0;
  const txsWaiting = isLoading || batchTxsQuery.isPlaceholderData || !batchTxsQuery.isFetched;
  const txs = txsWaiting ? [] : (batchTxsQuery.data?.items ?? []).filter((tx) => tx.hash !== TX_HASH);
  const blocksWaiting = isAdvanced && (isLoading || batchBlocksQuery.isPlaceholderData || !batchBlocksQuery.isFetched);
  const blocks = blocksWaiting ? [] : (batchBlocksQuery.data?.items ?? []);

  const titleNumber = number || (!isLoading && data?.number !== undefined ? String(data.number) : '');
  const currentNumber = titleNumber ? Number(titleNumber) : NaN;

  const goPrev = React.useCallback(() => {
    if (!Number.isFinite(currentNumber) || currentNumber === 0) {
      return;
    }
    router.push({ pathname: '/batches/[number]', query: { number: String(currentNumber - 1) } });
  }, [ currentNumber, router ]);

  const goNext = React.useCallback(() => {
    if (!Number.isFinite(currentNumber)) {
      return;
    }
    router.push({ pathname: '/batches/[number]', query: { number: String(currentNumber + 1) } });
  }, [ currentNumber, router ]);

  return (
    <Box mb={ 6 }>
      <Link href={ route({ pathname: '/batches' }) } fontSize="sm" fontWeight={ 600 } mb={ 3 } display="inline-flex">
        ← { t('backBat') }
      </Link>

      <Flex alignItems="center" justifyContent="space-between" gap={ 3 } flexWrap="wrap">
        <Text as="h1" fontSize={{ base: '1.45rem', lg: '1.65rem' }} fontWeight={ 600 } lineHeight="1.25">
          { t('batchOf') }{ ' ' }
          <Text as="span" fontFamily="mono" fontVariantNumeric="tabular-nums">
            { titleNumber || '—' }
          </Text>
        </Text>
        <Flex gap={ 2 }>
          <BatchNavButton
            onClick={ goPrev }
            disabled={ !Number.isFinite(currentNumber) || currentNumber === 0 }
          >
            { t('prevBatch') }
          </BatchNavButton>
          <BatchNavButton onClick={ goNext }>
            { t('nextBatch') }
          </BatchNavButton>
        </Flex>
      </Flex>
      <Text mt="6px" mb="18px" fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }}>
        { t('batchP') }
      </Text>

      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap="14px" mb="14px">
        <Tile
          label={ t('when') }
          isLoading={ isLoading }
          value={ data?.l1_timestamp ? (
            <TimeWithTooltip timestamp={ data.l1_timestamp } timeFormat="relative" enableIncrement/>
          ) : '—' }
        />
        <Tile
          label={ t('txs') }
          isLoading={ isLoading }
          value={ Number(data?.transactions_count || 0).toLocaleString() }
        />
        <Tile
          label={ t('blocks') }
          isLoading={ isLoading }
          value={ blocksCount.toLocaleString() }
        />
      </Grid>

      { isAdvanced && (
        <ContentCard px="16px" py="8px" mb="14px">
          <Flex justifyContent="space-between" gap={ 3 } py={ 3 } alignItems="center" flexWrap="wrap">
            <Text color="text.secondary">{ t('storageL') }</Text>
            <TxnBatchDA container={ data?.batch_data_container ?? undefined } isLoading={ isLoading }/>
          </Flex>
          { data?.batch_data_container === 'in_blob4844' && data.blobs && (
            <Box py={ 3 } borderTopWidth="1px" borderColor="border.divider">
              <Text fontWeight={ 600 } mb={ 3 }>{ t('batchData') }</Text>
              <OptimisticL2TxnBatchBlobEip4844 blobs={ data.blobs } isLoading={ isLoading }/>
            </Box>
          ) }
          { data?.batch_data_container === 'in_calldata' && (
            <Box py={ 3 } borderTopWidth="1px" borderColor="border.divider">
              <OptimisticL2TxnBatchBlobCallData
                l1TxHashes={ data.l1_transaction_hashes }
                l1Timestamp={ data.l1_timestamp }
                isLoading={ isLoading }
              />
            </Box>
          ) }
          { data?.batch_data_container === 'in_celestia' && data.blobs && (
            <Box py={ 3 } borderTopWidth="1px" borderColor="border.divider">
              <OptimisticL2TxnBatchBlobCelestia blobs={ data.blobs } isLoading={ isLoading }/>
            </Box>
          ) }
          { data?.batch_data_container === 'in_eigenda' && data.blobs && (
            <Box py={ 3 } borderTopWidth="1px" borderColor="border.divider">
              <OptimisticL2TxnBatchBlobEigenda blobs={ data.blobs } isLoading={ isLoading }/>
            </Box>
          ) }
        </ContentCard>
      ) }

      <Box ref={ txsListRef }>
        <ContentCard overflow="hidden" mb={ isAdvanced ? 4 : 0 }>
          <Flex
            as="header"
            alignItems="center"
            px="16px"
            py="12px"
            borderBottomWidth="1px"
            borderColor="border.divider"
          >
            <Text as="h3" fontSize="0.98rem" fontWeight={ 600 }>
              { t('txs') }
            </Text>
          </Flex>

          { txsWaiting && Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={ index } loading h="58px" w="100%" borderRadius="0"/>
          )) }

          { !txsWaiting && txs.map((tx, index) => (
            <LatestTxRow key={ `${ tx.hash }-${ index }` } tx={ tx } nameSystem={ isAdvanced }/>
          )) }

          { !txsWaiting && txs.length === 0 && (
            <Text py="36px" px="16px" textAlign="center" color="text.secondary" fontSize="14px">
              { t('emptyTx') }
            </Text>
          ) }

          { batchTxsQuery.pagination.isVisible && (
            <Flex
              justifyContent="flex-end"
              px="16px"
              py="10px"
              borderTopWidth="1px"
              borderColor="rgba(14, 30, 25, 0.10)"
              bg={{ _light: '#eef0ec', _dark: '#101412' }}
            >
              <Pagination { ...batchTxsQuery.pagination }/>
            </Flex>
          ) }
        </ContentCard>
      </Box>

      { isAdvanced && (
        <Box ref={ blocksListRef }>
          <ContentCard overflow="hidden">
            <Flex
              as="header"
              alignItems="center"
              px="16px"
              py="12px"
              borderBottomWidth="1px"
              borderColor="border.divider"
            >
              <Text as="h3" fontSize="0.98rem" fontWeight={ 600 }>
                { t('blocks') }
              </Text>
            </Flex>
            { blocksWaiting && Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={ index } loading h="58px" w="100%" borderRadius="0"/>
            )) }
            { !blocksWaiting && blocks.map((block, index) => (
              <LatestBlocksItem
                key={ block.height }
                block={ block }
                isLast={ index === blocks.length - 1 && !batchBlocksQuery.pagination.isVisible }
              />
            )) }
            { batchBlocksQuery.pagination.isVisible && (
              <Flex
                justifyContent="flex-end"
                px="16px"
                py="10px"
                borderTopWidth="1px"
                borderColor="rgba(14, 30, 25, 0.10)"
                bg={{ _light: '#eef0ec', _dark: '#101412' }}
              >
                <Pagination { ...batchBlocksQuery.pagination }/>
              </Flex>
            ) }
          </ContentCard>
        </Box>
      ) }
    </Box>
  );
};

export default OptimisticL2TxnBatch;
