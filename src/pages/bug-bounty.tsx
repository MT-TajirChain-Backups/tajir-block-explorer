// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const BugBounty = dynamic(() => import('src/slices/tjrscan/pages/bug-bounty/BugBounty'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/bug-bounty">
      <BugBounty/>
    </PageNextJs>
  );
};

export default Page;

export { base as getServerSideProps } from 'src/server/getServerSideProps/main';
