// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const VerifiedWalletDetails = dynamic(() => import('src/slices/tjrscan/pages/verified/VerifiedWalletDetails'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/verified/[id]">
      <VerifiedWalletDetails/>
    </PageNextJs>
  );
};

export default Page;

export { verifiedWallets as getServerSideProps } from 'src/server/getServerSideProps/main';
