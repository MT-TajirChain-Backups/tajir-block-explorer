// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import PageTitle from 'src/shell/page/title/PageTitle';

import useStatsQuery from 'src/slices/chain/stats/useStatsQuery';
import discriminateDetailedPrices from 'src/slices/gas/utils/price';
import { ContentCard } from 'src/slices/home/components/cards';
import useChartDataQuery from 'src/slices/home/hooks/useChartDataQuery';
import { useExplorerModeOptional } from 'src/slices/home/hooks/useExplorerMode';
import ChainIndicatorsChart from 'src/slices/home/pages/index/charts/ChainIndicatorsChart';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';
import StatsWidget from 'src/shared/stats/StatsWidget';

import { Button } from 'src/toolkit/chakra/button';
import { mdash } from 'src/toolkit/utils/htmlEntities';

function formatCount(value: string | number | null | undefined): string {
  if (value === null || value === undefined || value === '') {
    return mdash;
  }
  const num = Number(value);
  if (Number.isNaN(num)) {
    return String(value);
  }
  return num.toLocaleString();
}

function getAverageGasGwei(gasPrices?: schemas['StatsResponse']['gas_prices']): number | undefined {
  if (!gasPrices) {
    return undefined;
  }
  const detailed = discriminateDetailedPrices(gasPrices);
  if (detailed?.average?.price !== null && detailed?.average?.price !== undefined) {
    return Number(detailed.average.price);
  }
  if (typeof gasPrices.average === 'number') {
    return gasPrices.average;
  }
  return undefined;
}

const Statistics = () => {
  const { t } = useLocale();
  const router = useRouter();
  const explorerMode = useExplorerModeOptional();
  const isAdvanced = explorerMode?.isAdvanced ?? false;
  const symbol = config.chain.currency.symbol || 'TJR';

  const statsQuery = useStatsQuery();
  const chartQuery = useChartDataQuery('daily_txs');

  const avgBlockTimeSec = React.useMemo(() => {
    const ms = statsQuery.data?.average_block_time;
    if (ms === null || ms === undefined) {
      return undefined;
    }
    return ms / 1000;
  }, [ statsQuery.data?.average_block_time ]);

  const gasGwei = React.useMemo(
    () => getAverageGasGwei(statsQuery.data?.gas_prices),
    [ statsQuery.data?.gas_prices ],
  );

  const transferFee = React.useMemo(() => {
    if (gasGwei === null || gasGwei === undefined) {
      return undefined;
    }
    return 21000 * gasGwei / 1e9;
  }, [ gasGwei ]);

  const chartValue = React.useMemo(() => {
    const items = chartQuery.data?.[0]?.items;
    if (!items?.length) {
      return mdash;
    }
    const last = items[items.length - 1];
    if (last?.value === null || last?.value === undefined) {
      return mdash;
    }
    return Number(last.value).toLocaleString();
  }, [ chartQuery.data ]);

  const goAccounts = React.useCallback(() => {
    router.push({ pathname: '/accounts' });
  }, [ router ]);

  const goGasTracker = React.useCallback(() => {
    router.push({ pathname: '/gas-tracker' });
  }, [ router ]);

  const showChart = !chartQuery.isError && (chartQuery.isPending || (chartQuery.data?.[0]?.items?.length ?? 0) > 1);

  return (
    <Box maxW="1200px" mx="auto" w="100%">
      <PageTitle title={ t('stats') }/>
      <Text color="text.secondary" mt={ -4 } mb={ 6 } fontSize="sm">
        { t('statsP') }
      </Text>

      <Grid
        templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
        gap={ 3 }
        mb={ 6 }
      >
        <StatsWidget
          label={ t('sTot') }
          value={ formatCount(statsQuery.data?.total_transactions) }
          hint={ t('n1I') }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
          href={{ pathname: '/txs' }}
        />
        <StatsWidget
          label={ t('sWal') }
          value={ formatCount(statsQuery.data?.total_addresses) }
          hint={ t('sWalI') }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
          href={{ pathname: '/accounts' }}
        />
        <StatsWidget
          label={ t('n2') }
          value={ avgBlockTimeSec !== null && avgBlockTimeSec !== undefined ?
            `${ avgBlockTimeSec.toLocaleString(undefined, { maximumFractionDigits: 1 }) } ${ t('uS') }` :
            mdash }
          hint={ t('n2I') }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
        />
        { isAdvanced && (
          <>
            <StatsWidget
              label={ t('sBl') }
              value={ formatCount(statsQuery.data?.total_blocks) }
              hint={ t('sBlI') }
              isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
              href={{ pathname: '/blocks' }}
            />
            <StatsWidget
              label={ t('sGas') }
              value={ gasGwei !== null && gasGwei !== undefined ?
                `${ gasGwei.toLocaleString(undefined, { maximumFractionDigits: 2 }) } ${ t('uG') }` :
                mdash }
              isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
              href={{ pathname: '/gas-tracker' }}
            />
            <StatsWidget
              label={ t('n3') }
              value={ transferFee !== null && transferFee !== undefined ?
                `${ transferFee.toLocaleString(undefined, { maximumFractionDigits: 8 }) } ${ symbol }` :
                mdash }
              hint={ t('n3I') }
              isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
              href={{ pathname: '/gas-tracker' }}
            />
          </>
        ) }
      </Grid>

      { showChart && (
        <ContentCard p={{ base: 4, lg: 5 }} mb={ 6 }>
          <ChainIndicatorsChart
            isLoading={ chartQuery.isPending }
            value={ chartValue }
            chartQuery={ chartQuery }
            title={ t('chTx') }
            hint={ t('statsP') }
            chartHeight={{ base: '160px', lg: '220px' }}
          />
        </ContentCard>
      ) }

      <Flex gap={ 3 } justifyContent="center" flexWrap="wrap">
        <Button
          variant="outline"
          onClick={ goAccounts }
        >
          { t('accounts') }
        </Button>
        <Button
          variant="outline"
          onClick={ goGasTracker }
        >
          { t('gas') }
        </Button>
      </Flex>
    </Box>
  );
};

export default Statistics;
