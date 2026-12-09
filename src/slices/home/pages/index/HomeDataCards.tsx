// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import { DataCard } from 'src/slices/home/components/cards';

import config from 'src/config';
import { route } from 'src/shared/router/routes';

import { Link } from 'src/toolkit/chakra/link';
import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { mdash } from 'src/toolkit/utils/htmlEntities';

import useStatsHome from './stats/useStatsHome';
import { getStatsHomeDataItem } from './stats/utils';

type InsetRowProps = {
  label: string;
  value: React.ReactNode;
  isLoading?: boolean;
};

const InsetRow = ({ label, value, isLoading }: InsetRowProps) => (
  <Flex
    justifyContent="space-between"
    alignItems="center"
    gap={ 3 }
    py={ 2.5 }
    borderBottomWidth="1px"
    borderColor="border.divider"
    fontSize="sm"
    _last={{ borderBottomWidth: 0 }}
  >
    <Text color="text.secondary">{ label }</Text>
    <Skeleton loading={ Boolean(isLoading) }>
      <Text as="b" fontWeight={ 600 } textAlign="end">
        { value }
      </Text>
    </Skeleton>
  </Flex>
);

type Props = {
  isAdvanced: boolean;
};

const formatNum = (value: string | number | null | undefined, error?: boolean) => {
  if (error) {
    return mdash;
  }
  if (value === null || value === undefined || value === '') {
    return mdash;
  }
  const n = Number(value);
  return Number.isFinite(n) ? n.toLocaleString() : String(value);
};

const HomeDataCards = ({ isAdvanced }: Props) => {
  const { coreApiQuery, statsApiQuery } = useStatsHome();

  const totalTxs = getStatsHomeDataItem('total_transactions', coreApiQuery, statsApiQuery);
  const totalBlocks = getStatsHomeDataItem('total_blocks', coreApiQuery, statsApiQuery);
  const avgBlockTime = getStatsHomeDataItem('average_block_time', coreApiQuery, statsApiQuery);
  const totalAddresses = getStatsHomeDataItem('total_addresses', coreApiQuery, statsApiQuery);
  const gas = getStatsHomeDataItem('gas_prices', coreApiQuery, statsApiQuery);

  const avgSeconds = (() => {
    if (!avgBlockTime || avgBlockTime.id !== 'average_block_time' || avgBlockTime.isError || avgBlockTime.data === null || avgBlockTime.data === undefined) {
      return mdash;
    }
    const n = Number(avgBlockTime.data);
    return Number.isFinite(n) ? `${ n.toLocaleString(undefined, { maximumFractionDigits: 1 }) }s` : mdash;
  })();

  const gasLabel = (() => {
    if (!gas || gas.id !== 'gas_prices' || gas.isError) {
      return mdash;
    }
    const average = gas.data?.gas_prices?.average;
    if (average === null || average === undefined) {
      return mdash;
    }
    const price = typeof average === 'number' ? average : average.price;
    if (price === null || price === undefined) {
      return mdash;
    }
    return `${ Number(price).toLocaleString(undefined, { maximumFractionDigits: 2 }) } Gwei`;
  })();

  const txsToday = coreApiQuery.data?.transactions_today;

  return (
    <Grid
      templateColumns={{ base: '1fr', lg: 'repeat(2, minmax(0, 1fr))' }}
      gap={ 4 }
    >
      <DataCard
        title="Total transactions"
        action={ (
          <Link href={ route({ pathname: '/txs' }) } fontSize="xs" fontWeight={ 600 } variant="secondary">
            Statistics
          </Link>
        ) }
        value={ (
          <Skeleton loading={ Boolean(totalTxs?.isLoading) }>
            <Box as="span">
              { totalTxs && totalTxs.id === 'total_transactions' ?
                formatNum(totalTxs.data, totalTxs.isError) :
                mdash }
            </Box>
          </Skeleton>
        ) }
      >
        <Box bg={{ _light: '#F6F7F5', _dark: 'whiteAlpha.100' }} borderRadius="lg" px={ 3.5 }>
          <InsetRow
            label="Transactions today"
            value={ formatNum(txsToday, coreApiQuery.isError) }
            isLoading={ coreApiQuery.isPlaceholderData }
          />
          <InsetRow
            label="Wallet addresses"
            value={ totalAddresses && totalAddresses.id === 'total_addresses' ?
              formatNum(totalAddresses.data, totalAddresses.isError) :
              mdash }
            isLoading={ totalAddresses?.isLoading }
          />
          <InsetRow
            label="Time to confirm"
            value={ avgSeconds }
            isLoading={ avgBlockTime?.isLoading }
          />
          { isAdvanced && (
            <>
              <InsetRow
                label="Total blocks"
                value={ totalBlocks && totalBlocks.id === 'total_blocks' ?
                  formatNum(totalBlocks.data, totalBlocks.isError) :
                  mdash }
                isLoading={ totalBlocks?.isLoading }
              />
              <InsetRow
                label="Gas price"
                value={ gasLabel }
                isLoading={ gas?.isLoading }
              />
            </>
          ) }
        </Box>
      </DataCard>

      <DataCard
        title="Network overview"
        action={ (
          <Link href={ route({ pathname: '/stats' }) } fontSize="xs" fontWeight={ 600 } variant="secondary">
            More
          </Link>
        ) }
        value={ (
          <Skeleton loading={ Boolean(totalBlocks?.isLoading) }>
            <Box as="span">
              { totalBlocks && totalBlocks.id === 'total_blocks' ?
                formatNum(totalBlocks.data, totalBlocks.isError) :
                mdash }
              <Text as="span" fontSize="md" fontWeight={ 500 } color="text.secondary" ml={ 2 }>
                blocks
              </Text>
            </Box>
          </Skeleton>
        ) }
        footer={ `${ config.chain.name } · live from explorer API` }
      >
        <Box bg={{ _light: '#F6F7F5', _dark: 'whiteAlpha.100' }} borderRadius="lg" px={ 3.5 }>
          <InsetRow label="Average block time" value={ avgSeconds } isLoading={ avgBlockTime?.isLoading }/>
          <InsetRow label="Gas tracker" value={ gasLabel } isLoading={ gas?.isLoading }/>
          <InsetRow
            label="Wallet addresses"
            value={ totalAddresses && totalAddresses.id === 'total_addresses' ?
              formatNum(totalAddresses.data, totalAddresses.isError) :
              mdash }
            isLoading={ totalAddresses?.isLoading }
          />
        </Box>
      </DataCard>
    </Grid>
  );
};

export default React.memo(HomeDataCards);
