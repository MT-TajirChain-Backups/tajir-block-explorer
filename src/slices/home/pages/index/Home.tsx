// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box } from '@chakra-ui/react';
import React from 'react';

import { ContentCard } from 'src/slices/home/components/cards';
import { HomeDataContextProvider } from 'src/slices/home/contexts/home-data-context';
import { HomeRpcDataContextProvider } from 'src/slices/home/contexts/rpc-data-context';
import useChartDataQuery from 'src/slices/home/hooks/useChartDataQuery';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';

import AdBanner from 'src/features/ads/banner/components/AdBanner';
import LatestArbitrumL2Batches from 'src/features/rollup/arbitrum/pages/home/LatestArbitrumL2Batches';

import config from 'src/config';
import useIsMobile from 'src/shared/hooks/useIsMobile';
import { useLocale } from 'src/shared/i18n/LocaleProvider';

import LatestBlocks from './blocks/LatestBlocks';
import HomeDailyChart from './charts/HomeDailyChart';
import HeroBanner from './HeroBanner';
import HomeBiz from './HomeBiz';
import HomeDataCards from './HomeDataCards';
import HomeTasks from './HomeTasks';
import Transactions from './txs/Transactions';

const rollupFeature = config.features.rollup;

const Home = () => {
  const isMobile = useIsMobile();
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const chartQuery = useChartDataQuery('daily_txs');
  const showChart = !chartQuery.isError && (chartQuery.isPending || (chartQuery.data?.[0]?.items?.length ?? 0) > 1);
  const columnsRef = React.useRef<HTMLDivElement>(null);
  const [ advancedTxCount, setAdvancedTxCount ] = React.useState(8);

  React.useLayoutEffect(() => {
    if (!isAdvanced) {
      return;
    }
    const root = columnsRef.current;
    if (!root) {
      return;
    }

    const measure = () => {
      const left = root.children[0] as HTMLElement | undefined;
      const right = root.children[1] as HTMLElement | undefined;
      if (!left || !right || getComputedStyle(root).display !== 'grid') {
        return;
      }
      const row = left.querySelector<HTMLElement>('[data-home-tx]');
      if (!row || row.offsetHeight === 0) {
        return;
      }
      const rows = left.querySelectorAll('[data-home-tx]').length;
      const chrome = left.offsetHeight - rows * row.offsetHeight;
      const next = Math.max(5, Math.ceil((right.offsetHeight - chrome) / row.offsetHeight));
      const capped = Math.min(next, 24);
      setAdvancedTxCount((current) => current === capped ? current : capped);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [ isAdvanced, showChart ]);

  const leftWidget = (() => {
    if (rollupFeature.isEnabled && !rollupFeature.homepage.showLatestBlocks) {
      switch (rollupFeature.type) {
        case 'arbitrum':
          return <LatestArbitrumL2Batches/>;
      }
    }

    return <LatestBlocks/>;
  })();

  return (
    <HomeDataContextProvider>
      <HomeRpcDataContextProvider>
        <Box as="main" fontSize="14px" lineHeight="1.55">
          <HeroBanner/>

          <Box
            maxW="1200px"
            mx="auto"
            w="100%"
            px={{ base: 4, lg: 6 }}
            mt="14px"
          >
            <HomeDataCards isAdvanced={ isAdvanced }/>
          </Box>

          <Box
            maxW="1200px"
            mx="auto"
            w="100%"
            px={{ base: 4, lg: 6 }}
            mt="28px"
          >
            <HomeTasks/>
          </Box>

          <Box
            maxW="1200px"
            mx="auto"
            w="100%"
            px={{ base: 4, lg: 6 }}
            mt="28px"
          >
            { isAdvanced ? (
              <Box
                ref={ columnsRef }
                display={{ base: 'flex', lg: 'grid' }}
                flexDirection="column"
                gridTemplateColumns={{ lg: 'minmax(0, 1.6fr) minmax(280px, 1fr)' }}
                gap="14px"
                w="100%"
                minW={ 0 }
                alignItems="start"
              >
                <ContentCard p={ 0 } overflow="hidden" minW={ 0 }>
                  <Transactions count={ advancedTxCount }/>
                </ContentCard>
                <Box
                  display="grid"
                  gap="18px"
                  minW={ 0 }
                  alignSelf={{ lg: 'stretch' }}
                  h={{ lg: '100%' }}
                  gridTemplateRows={{ lg: showChart ? 'auto minmax(0, 1fr)' : 'minmax(0, 1fr)' }}
                >
                  { showChart && (
                    <ContentCard p="16px 18px" overflow="hidden">
                      <HomeDailyChart
                        title={ t('chTx') }
                        description={ t('chTxD') }
                        unit={ t('uTx') }
                        isLoading={ chartQuery.isPending }
                        items={ chartQuery.data?.[0]?.items }
                      />
                    </ContentCard>
                  ) }
                  <ContentCard
                    p={ 0 }
                    overflow="hidden"
                    h={{ lg: '100%' }}
                    display={{ lg: 'flex' }}
                    flexDirection={{ lg: 'column' }}
                  >
                    { leftWidget }
                  </ContentCard>
                </Box>
              </Box>
            ) : (
              <ContentCard p={ 0 } overflow="hidden">
                <Transactions/>
              </ContentCard>
            ) }
          </Box>

          { isMobile && <AdBanner mt={ 6 } mx="auto" justifyContent="center" format="mobile"/> }

          <Box
            maxW="1200px"
            mx="auto"
            w="100%"
            px={{ base: 4, lg: 6 }}
            mt="28px"
            mb="14px"
          >
            <HomeBiz/>
          </Box>
        </Box>
      </HomeRpcDataContextProvider>
    </HomeDataContextProvider>
  );
};

export default Home;
