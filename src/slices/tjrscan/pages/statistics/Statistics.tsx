// SPDX-License-Identifier: LicenseRef-Blockscout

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
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Button } from 'src/toolkit/chakra/button';
import { Hint } from 'src/toolkit/components/Hint/Hint';
import { mdash } from 'src/toolkit/utils/htmlEntities';

function LabelWithHint({ text, hint, icon }: { text: string; hint?: string; icon?: React.ComponentProps<typeof SpriteIcon>['name'] }) {
  return (
    <Flex as="span" alignItems="center" gap={ 1.5 }>
      { icon && <SpriteIcon name={ icon } boxSize="16px" color="#0a7861"/> }
      { text }
      { hint && <Hint label={ hint } boxSize={ 4 }/> }
    </Flex>
  );
}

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
          label={ <LabelWithHint text={ t('sTot') } hint={ t('n1I') } icon="transactions"/> }
          value={ formatCount(statsQuery.data?.total_transactions) }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
          href={{ pathname: '/txs' }}
        />
        <StatsWidget
          label={ <LabelWithHint text={ t('sWal') } hint={ t('sWalI') } icon="wallet"/> }
          value={ formatCount(statsQuery.data?.total_addresses) }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
          href={{ pathname: '/accounts' }}
        />
        <StatsWidget
          label={ <LabelWithHint text={ t('n2') } hint={ t('n2I') } icon="clock"/> }
          value={ avgBlockTimeSec !== null && avgBlockTimeSec !== undefined ?
            `${ avgBlockTimeSec.toLocaleString(undefined, { maximumFractionDigits: 1 }) } ${ t('uS') }` :
            mdash }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
        />
        { isAdvanced && (
          <>
            <StatsWidget
              label={ <LabelWithHint text={ t('sBl') } hint={ t('sBlI') } icon="block"/> }
              value={ formatCount(statsQuery.data?.total_blocks) }
              isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
              href={{ pathname: '/blocks' }}
            />
            <StatsWidget
              label={ <LabelWithHint text={ t('sGas') } icon="gas"/> }
              value={ gasGwei !== null && gasGwei !== undefined ?
                `${ gasGwei.toLocaleString(undefined, { maximumFractionDigits: 2 }) } ${ t('uG') }` :
                mdash }
              isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
              href={{ pathname: '/gas-tracker' }}
            />
            <StatsWidget
              label={ <LabelWithHint text={ t('n3') } hint={ t('n3I') } icon="tokens"/> }
              value={ transferFee !== null && transferFee !== undefined ?
                `${ transferFee.toLocaleString(undefined, { maximumFractionDigits: 8 }) } ${ symbol }` :
                mdash }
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
          bg={{ _light: '#10231C', _dark: '#F3CD52' }}
          color={{ _light: 'white', _dark: 'black' }}
          _hover={{ opacity: 0.9 }}
          onClick={ goAccounts }
          gap={ 2 }
        >
          <SpriteIcon name="wallet" boxSize={ 4 }/>
          { t('accounts') }
        </Button>
        <Button
          bg={{ _light: '#10231C', _dark: '#F3CD52' }}
          color={{ _light: 'white', _dark: 'black' }}
          _hover={{ opacity: 0.9 }}
          onClick={ goGasTracker }
          gap={ 2 }
        >
          <SpriteIcon name="gas" boxSize={ 4 }/>
          { t('gas') }
        </Button>
      </Flex>
    </Box>
  );
};

export default Statistics;
