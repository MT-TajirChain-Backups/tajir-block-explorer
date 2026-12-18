// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import LatestTxRow from 'src/slices/home/pages/index/txs/LatestTxRow';
import { TX_HASH, TX_ITEM } from 'src/slices/tx/stubs/tx';

import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { generateListStub } from 'src/shared/pagination/utils';
import { route } from 'src/shared/router/routes';

import { Link } from 'src/toolkit/chakra/link';
import { Skeleton } from 'src/toolkit/chakra/skeleton';

type BlockShape = {
  height?: number | null;
  timestamp?: string | null;
  transactions_count?: number | null;
  gas_used_percentage?: number | null;
};

type Props = {
  block: BlockShape | undefined;
  heightOrHash: string;
  isLoading?: boolean;
};

function isSystemTx(tx: { transaction_types?: Array<string> | null }) {
  const types = tx.transaction_types ?? [];
  return types.includes('op_stack_l1_attributes_transaction') || types.includes('op_stack_post_exec_transaction');
}

const Tile = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <ContentCard px="16px" py="14px">
    <Text fontSize="13px" color="text.secondary">{ label }</Text>
    <Text mt="6px" fontSize="1.25rem" fontWeight={ 600 } lineHeight="1.2">{ value }</Text>
  </ContentCard>
);

const BlockScan = ({ block, heightOrHash, isLoading }: Props) => {
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const txsQuery = useApiPaginatedQuery({
    resourceName: 'core:block_txs',
    pathParams: { height_or_hash: heightOrHash },
    options: {
      enabled: Boolean(heightOrHash) && !isLoading,
      placeholderData: generateListStub<'core:block_txs'>(TX_ITEM, 10, { next_page_params: {
        block_number: 9004925,
        index: 49,
        items_count: 50,
      } }),
    },
  });
  const waiting = txsQuery.isPlaceholderData || !txsQuery.isFetched;
  const txs = waiting ? [] : (txsQuery.data?.items ?? []).filter((tx) => {
    if (tx.hash === TX_HASH) {
      return false;
    }
    return isAdvanced || !isSystemTx(tx);
  });
  const usage = block?.gas_used_percentage;

  return (
    <Box mb={ 6 }>
      <Link href={ route({ pathname: '/blocks' }) } fontSize="sm" fontWeight={ 600 } mb={ 3 } display="inline-flex">
        ← { t('backBl') }
      </Link>
      <Text as="h1" fontSize="1.45rem" fontWeight={ 600 } lineHeight="1.25">
        { t('blkOf') } { block?.height ?? heightOrHash }
      </Text>
      <Text mt="6px" mb="16px" fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }}>{ t('blocksP') }</Text>
      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={ 3 } mb={ 4 }>
        <Tile
          label={ t('when') }
          value={ block?.timestamp ? (
            <TimeWithTooltip timestamp={ block.timestamp } timeFormat="relative" enableIncrement/>
          ) : '—' }
        />
        <Tile label={ t('txs') } value={ Number(block?.transactions_count || 0).toLocaleString() }/>
        <Tile
          label={ t('usage') }
          value={ usage === undefined || usage === null ? '—' : `${ Number(usage).toLocaleString(undefined, { maximumFractionDigits: 2 }) }%` }
        />
      </Grid>
      <ContentCard overflow="hidden">
        <Text as="h3" px="16px" py="12px" fontSize="0.98rem" fontWeight={ 600 } borderBottomWidth="1px" borderColor="border.divider">
          { t('txs') }
        </Text>
        { waiting && Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={ index } loading h="58px" w="100%" borderRadius="0"/>
        )) }
        { !waiting && txs.map((tx, index) => (
          <LatestTxRow key={ `${ tx.hash }-${ index }` } tx={ tx } nameSystem={ isAdvanced }/>
        )) }
        { !waiting && txs.length === 0 && (
          <Text py="32px" textAlign="center" color="text.secondary">{ t('emptyTx') }</Text>
        ) }
      </ContentCard>
    </Box>
  );
};

export default BlockScan;
