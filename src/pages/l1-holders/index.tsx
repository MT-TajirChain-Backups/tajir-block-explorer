// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const L1Holders = dynamic(() => import('src/features/l1-holders/pages/index/L1Holders'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/l1-holders">
      <L1Holders/>
    </PageNextJs>
  );
};

export default Page;

export { l1Holders as getServerSideProps } from 'src/server/getServerSideProps/main';
