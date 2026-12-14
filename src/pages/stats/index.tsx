// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

import ChainStatsIndex from 'src/features/chain-stats/pages/index/ChainStatsIndex';
import MultichainStats from 'src/features/multichain/pages/stats/MultichainStats';

import config from 'src/config';

const Statistics = dynamic(() => import('src/slices/tjrscan/pages/statistics/Statistics'), { ssr: false });

const Page: NextPage = () => {
  const content = (() => {
    if (config.features.multichain.isEnabled) {
      return <MultichainStats/>;
    }
    // Without the stats microservice, show the tjrscan-style counters page.
    if (!config.features.stats.isEnabled) {
      return <Statistics/>;
    }
    return <ChainStatsIndex/>;
  })();

  return (
    <PageNextJs pathname="/stats">
      { content }
    </PageNextJs>
  );
};

export default Page;

export { base as getServerSideProps } from 'src/server/getServerSideProps/main';
