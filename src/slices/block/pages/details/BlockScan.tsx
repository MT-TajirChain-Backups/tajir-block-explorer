// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import BlockAdvancedSections from 'src/slices/block/pages/details/BlockAdvancedSections';
import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import LatestTxRow from 'src/slices/home/pages/index/txs/LatestTxRow';
import { TX_HASH, TX_ITEM } from 'src/slices/tx/stubs/tx';

import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { generateListStub } from 'src/shared/pagination/utils';
import { getBlockBackHref, getBlockBackLabelKey } from 'src/shared/router/last-list-path';
import { route } from 'src/shared/router/routes';

import { Link } from 'src/toolkit/chakra/link';
import { Skeleton } from 'src/toolkit/chakra/skeleton';

type Props = {
  block: schemas['BlockResponse'] | undefined;
  heightOrHash: string;
  isLoading?: boolean;
};

function isSystemTx(tx: { transaction_types?: Array<string> | null }) {
  const types = tx.transaction_types ?? [];
  return types.includes('op_stack_l1_attributes_transaction') || types.includes('op_stack_post_exec_transaction');
}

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

const BlockScan = ({ block, heightOrHash, isLoading }: Props) => {
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const [ backHref, setBackHref ] = React.useState(route({ pathname: '/blocks' }));
  const [ backLabelKey, setBackLabelKey ] = React.useState(getBlockBackLabelKey(route({ pathname: '/blocks' })));

  React.useEffect(() => {
    const href = getBlockBackHref();
    setBackHref(href);
    setBackLabelKey(getBlockBackLabelKey(href));
  }, []);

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
  const waiting = isLoading || txsQuery.isPlaceholderData || !txsQuery.isFetched;
  const rawItems = waiting ? [] : (txsQuery.data?.items ?? []).filter((tx) => tx.hash !== TX_HASH);
  const txs = isAdvanced ? rawItems : rawItems.filter((tx) => !isSystemTx(tx));
  const usage = block?.gas_used_percentage;
  const blockNumber = block?.height ?? heightOrHash;
  const emptyKey = (() => {
    if (isAdvanced || rawItems.length === 0) {
      return 'noTx';
    }
    return 'emptySys';
  })();

  return (
    <Box mb={ 6 }>
      <Link href={ backHref } fontSize="sm" fontWeight={ 600 } mb={ 3 } display="inline-flex">
        ← { t(backLabelKey) }
      </Link>

      <Text as="h1" fontSize={{ base: '1.45rem', lg: '1.65rem' }} fontWeight={ 600 } lineHeight="1.25">
        { t('blkOf') }{ ' ' }
        <Text as="span" fontFamily="mono" fontVariantNumeric="tabular-nums">
          { blockNumber }
        </Text>
      </Text>
      <Text mt="6px" mb="18px" fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }}>
        { t('blocksP') }
      </Text>

      <Grid
        templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }}
        gap="14px"
        mb="14px"
      >
        <Tile
          label={ t('when') }
          isLoading={ isLoading }
          value={ block?.timestamp ? (
            <TimeWithTooltip timestamp={ block.timestamp } timeFormat="relative" enableIncrement/>
          ) : '—' }
        />
        <Tile
          label={ t('txs') }
          isLoading={ isLoading }
          value={ Number(block?.transactions_count || 0).toLocaleString() }
        />
        <Tile
          label={ t('usage') }
          isLoading={ isLoading }
          value={
            usage === undefined || usage === null ?
              '—' :
              (
                <Text as="span" fontFamily="mono" fontVariantNumeric="tabular-nums">
                  { `${ Number(usage).toLocaleString(undefined, { maximumFractionDigits: 2 }) }%` }
                </Text>
              )
          }
        />
      </Grid>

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
            { t('txs') }
          </Text>
        </Flex>

        { waiting && Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={ index } loading h="58px" w="100%" borderRadius="0"/>
        )) }

        { !waiting && txs.map((tx, index) => (
          <LatestTxRow key={ `${ tx.hash }-${ index }` } tx={ tx } nameSystem={ isAdvanced }/>
        )) }

        { !waiting && txs.length === 0 && (
          <Text py="36px" px="16px" textAlign="center" color="text.secondary" fontSize="14px">
            { t(emptyKey) }
          </Text>
        ) }

        { isAdvanced && (
          <BlockAdvancedSections
            data={ block }
            heightOrHash={ heightOrHash }
            isLoading={ isLoading }
          />
        ) }
      </ContentCard>
    </Box>
  );
};

export default BlockScan;
