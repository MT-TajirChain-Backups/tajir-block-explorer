// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex } from '@chakra-ui/react';
import React from 'react';

import { ContentCard } from 'src/slices/home/components/cards';
import { HomeDataContextProvider } from 'src/slices/home/contexts/home-data-context';
import { HomeRpcDataContextProvider } from 'src/slices/home/contexts/rpc-data-context';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';

import AdBanner from 'src/features/ads/banner/components/AdBanner';
import LatestArbitrumL2Batches from 'src/features/rollup/arbitrum/pages/home/LatestArbitrumL2Batches';

import config from 'src/config';
import useIsMobile from 'src/shared/hooks/useIsMobile';

import LatestBlocks from './blocks/LatestBlocks';
import ChainIndicators from './charts/ChainIndicators';
import HeroBanner from './HeroBanner';
import HomeBiz from './HomeBiz';
import HomeDataCards from './HomeDataCards';
import HomeTasks from './HomeTasks';
import Transactions from './txs/Transactions';

const rollupFeature = config.features.rollup;

const Home = () => {
  const isMobile = useIsMobile();
  const { isAdvanced } = useExplorerMode();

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
        <Box as="main">
          <HeroBanner/>

          <Box
            maxW="1200px"
            mx="auto"
            w="100%"
            px={{ base: 4, lg: 6 }}
            mt={{ base: 5, lg: 6 }}
          >
            <HomeDataCards isAdvanced={ isAdvanced }/>
          </Box>

          <Box
            maxW="1200px"
            mx="auto"
            w="100%"
            px={{ base: 4, lg: 6 }}
            mt={{ base: 10, lg: 12 }}
          >
            <HomeTasks/>
          </Box>

          <Box
            maxW="1200px"
            mx="auto"
            w="100%"
            px={{ base: 4, lg: 6 }}
            mt={{ base: 10, lg: 12 }}
          >
            { isAdvanced ? (
              <Flex mt={ 0 } direction={{ base: 'column', lg: 'row' }} columnGap={ 8 } rowGap={ 6 }>
                <Box flexShrink={ 0 } w={{ lg: '360px' }}>
                  <ContentCard p={{ base: 3, lg: 4 }}>
                    { leftWidget }
                  </ContentCard>
                  <Box mt={ 4 }>
                    <ContentCard p={{ base: 3, lg: 4 }} overflow="hidden">
                      <ChainIndicators/>
                    </ContentCard>
                  </Box>
                </Box>
                <Box flexGrow={ 1 } minW={ 0 }>
                  <ContentCard p={{ base: 3, lg: 4 }}>
                    <Transactions/>
                  </ContentCard>
                </Box>
              </Flex>
            ) : (
              <ContentCard p={{ base: 3, lg: 4 }}>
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
            mt={{ base: 10, lg: 12 }}
            mb={{ base: 4, lg: 6 }}
          >
            <HomeBiz/>
          </Box>
        </Box>
      </HomeRpcDataContextProvider>
    </HomeDataContextProvider>
  );
};

export default Home;
