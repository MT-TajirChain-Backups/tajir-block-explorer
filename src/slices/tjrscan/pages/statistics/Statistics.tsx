// SPDX-License-Identifier: LicenseRef-Blockscout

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
import HomeDailyChart from 'src/slices/home/pages/index/charts/HomeDailyChart';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';
import StatsWidget from 'src/shared/stats/StatsWidget';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Button } from 'src/toolkit/chakra/button';
import { Tooltip } from 'src/toolkit/chakra/tooltip';
import { mdash } from 'src/toolkit/utils/htmlEntities';

function LabelWithHint({ text, hint }: { text: string; hint?: string }) {
  return (
    <Flex as="span" alignItems="center" gap={ 1.5 }>
      <Text as="span" fontSize="14px" fontWeight={ 500 } color={{ _light: '#4B4B4B', _dark: '#C8CED6' }}>
        { text }
      </Text>
      { hint && (
        <Tooltip content={ hint } positioning={{ placement: 'top' }}>
          <Box
            as="span"
            display="inline-flex"
            alignItems="center"
            justifyContent="center"
            lineHeight={ 0 }
            cursor="help"
            color={{ _light: 'gray.500', _dark: 'gray.300' }}
            _hover={{ color: 'hover' }}
          >
            <SpriteIcon name="info" boxSize={ 4 }/>
          </Box>
        </Tooltip>
      ) }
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
        gap={ 4 }
        mb={ 6 }
      >
        <StatsWidget
          label={ <LabelWithHint text={ t('sTot') } hint={ t('n1I') }/> }
          value={ formatCount(statsQuery.data?.total_transactions) }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
          href={{ pathname: '/txs' }}
        />
        <StatsWidget
          label={ <LabelWithHint text={ t('sWal') } hint={ t('sWalI') }/> }
          value={ formatCount(statsQuery.data?.total_addresses) }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
          href={{ pathname: '/accounts' }}
        />
        <StatsWidget
          label={ <LabelWithHint text={ t('n2') } hint={ t('n2I') }/> }
          value={ avgBlockTimeSec !== null && avgBlockTimeSec !== undefined ? (
            <Box as="span" dir="ltr" display="inline-block">
              { `${ avgBlockTimeSec.toLocaleString(undefined, { maximumFractionDigits: 1 }) } ${ t('uS') }` }
            </Box>
          ) : mdash }
          isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
        />
        { isAdvanced && (
          <>
            <StatsWidget
              label={ <LabelWithHint text={ t('sBl') } hint={ t('sBlI') }/> }
              value={ formatCount(statsQuery.data?.total_blocks) }
              isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
              href={{ pathname: '/blocks' }}
            />
            <StatsWidget
              label={ <LabelWithHint text={ t('sGas') }/> }
              value={ gasGwei !== null && gasGwei !== undefined ? (
                <Box as="span" dir="ltr" display="inline-block">
                  { `${ gasGwei.toLocaleString(undefined, { maximumFractionDigits: 2 }) } ${ t('uG') }` }
                </Box>
              ) : mdash }
              isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
              href={{ pathname: '/gas-tracker' }}
            />
            <StatsWidget
              label={ <LabelWithHint text={ t('n3') } hint={ t('n3I') }/> }
              value={ transferFee !== null && transferFee !== undefined ? (
                <Box as="span" dir="ltr" display="inline-block">
                  { `${ transferFee.toLocaleString(undefined, { maximumFractionDigits: 8 }) } ${ symbol }` }
                </Box>
              ) : mdash }
              isLoading={ statsQuery.isPlaceholderData || statsQuery.isPending }
              href={{ pathname: '/gas-tracker' }}
            />
          </>
        ) }
      </Grid>

      { showChart && (
        <ContentCard p="16px 18px" mb="14px" overflow="hidden">
          <HomeDailyChart
            wide
            title={ t('chTx') }
            description={ t('chTxD') }
            unit={ t('uTx') }
            isLoading={ chartQuery.isPending }
            items={ chartQuery.data?.[0]?.items }
          />
        </ContentCard>
      ) }

      <Flex gap="10px" justifyContent="center" flexWrap="wrap">
        <Button
          variant="outline"
          h="auto"
          minH="unset"
          px="16px"
          py="9px"
          gap="8px"
          borderRadius="8px"
          borderWidth="1px"
          fontSize="14px"
          fontWeight={ 600 }
          lineHeight="1.2"
          bg={{ _light: '#ffffff', _dark: '#131716' }}
          color={{ _light: '#0c1412', _dark: '#f1f3f0' }}
          borderColor={{ _light: 'rgba(14,30,25,0.20)', _dark: 'rgba(255,255,255,0.18)' }}
          _hover={{
            bg: { _light: '#ffffff', _dark: '#131716' },
            borderColor: { _light: '#0a7861', _dark: '#2cbb9b' },
            boxShadow: 'none',
          }}
          onClick={ goAccounts }
        >
          <SpriteIcon name="wallet" boxSize="16px"/>
          { t('accounts') }
        </Button>
        <Button
          variant="outline"
          h="auto"
          minH="unset"
          px="16px"
          py="9px"
          gap="8px"
          borderRadius="8px"
          borderWidth="1px"
          fontSize="14px"
          fontWeight={ 600 }
          lineHeight="1.2"
          bg={{ _light: '#ffffff', _dark: '#131716' }}
          color={{ _light: '#0c1412', _dark: '#f1f3f0' }}
          borderColor={{ _light: 'rgba(14,30,25,0.20)', _dark: 'rgba(255,255,255,0.18)' }}
          _hover={{
            bg: { _light: '#ffffff', _dark: '#131716' },
            borderColor: { _light: '#0a7861', _dark: '#2cbb9b' },
            boxShadow: 'none',
          }}
          onClick={ goGasTracker }
        >
          <SpriteIcon name="tokens" boxSize="16px"/>
          { t('gas') }
        </Button>
      </Flex>
    </Box>
  );
};

export default Statistics;
