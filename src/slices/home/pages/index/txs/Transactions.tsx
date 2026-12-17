// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box } from '@chakra-ui/react';
import React from 'react';

import { SocketProvider } from 'src/api/socket/context';

import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';

import useAuth from 'src/features/account/hooks/useIsAuth';
import LatestWatchlistTxs from 'src/features/account/pages/home/LatestWatchlistTxs';
import LatestZetaChainCCTXs from 'src/features/chain-variants/zeta-chain/pages/home/LatestZetaChainCCTXs';
import LatestCrossChainTxs from 'src/features/cross-chain-txs/pages/home/LatestCrossChainTxs';
import LatestArbitrumDeposits from 'src/features/rollup/arbitrum/pages/home/LatestArbitrumDeposits';
import { layerLabels } from 'src/features/rollup/common/utils/layer';
import LatestOptimisticDeposits from 'src/features/rollup/optimism/pages/home/LatestOptimisticDeposits';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';

import { Heading } from 'src/toolkit/chakra/heading';
import AdaptiveTabs from 'src/toolkit/components/AdaptiveTabs/AdaptiveTabs';

import LatestTxs from './LatestTxs';

const rollupFeature = config.features.rollup;
const zetachainFeature = config.features.zetachain;
const crossChainTxsFeature = config.features.crossChainTxs;

type Props = {
  count?: number;
};

const Transactions = ({ count }: Props) => {
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const isAuth = useAuth();

  const tabs = [
    zetachainFeature.isEnabled && {
      id: 'cctx',
      title: 'Cross-chain',
      component: (
        <SocketProvider url={ config.apis.zetachain?.socketEndpoint } name="zetachain">
          <LatestZetaChainCCTXs/>
        </SocketProvider>
      ),
    },
    {
      id: 'txn',
      title: (() => {
        if (zetachainFeature.isEnabled) {
          return 'ZetaChain EVM';
        }
        if (crossChainTxsFeature.isEnabled) {
          return 'Txns';
        }
        return 'Latest txn';
      })(),
      component: <LatestTxs hideHeader count={ count }/>,
    },
    rollupFeature.isEnabled && rollupFeature.type === 'optimistic' && {
      id: 'deposits',
      title: `Deposits (${ layerLabels.parent }→${ layerLabels.current } txn)`,
      component: <LatestOptimisticDeposits/>,
    },
    rollupFeature.isEnabled && rollupFeature.type === 'arbitrum' && {
      id: 'deposits',
      title: `Deposits (${ layerLabels.parent }→${ layerLabels.current } txn)`,
      component: <LatestArbitrumDeposits/>,
    },
    crossChainTxsFeature.isEnabled && {
      id: 'cross_chain_txs',
      title: 'Cross-chain txns',
      component: <LatestCrossChainTxs/>,
    },
    isAuth && {
      id: 'watchlist',
      title: 'Watch list',
      component: <LatestWatchlistTxs/>,
    },
  ].filter(Boolean);

  if (!isAdvanced || tabs.length <= 1) {
    return (
      <Box display="flex" flexDirection="column" flex="1" minH={ 0 } w="100%">
        <LatestTxs count={ count }/>
      </Box>
    );
  }

  return (
    <Box display="flex" flexDirection="column" flex="1" minH={ 0 } w="100%">
      <Heading level="3" mb={ 3 }>{ t('latestTx') }</Heading>
      <AdaptiveTabs tabs={ tabs } unmountOnExit={ false } listProps={{ mb: 3 }}/>
    </Box>
  );
};

export default Transactions;
