// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const VerifiedWallets = dynamic(() => import('src/slices/tjrscan/pages/verified/VerifiedWallets'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/verified">
      <VerifiedWallets/>
    </PageNextJs>
  );
};

export default Page;

export { verifiedWallets as getServerSideProps } from 'src/server/getServerSideProps/main';
