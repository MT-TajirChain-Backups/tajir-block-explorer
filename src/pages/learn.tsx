// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const Learn = dynamic(() => import('src/slices/tjrscan/pages/learn/Learn'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/learn">
      <Learn/>
    </PageNextJs>
  );
};

export default Page;

export { base as getServerSideProps } from 'src/server/getServerSideProps/main';
