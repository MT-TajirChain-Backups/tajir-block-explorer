// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const DeveloperNotes = dynamic(() => import('src/slices/tjrscan/pages/developer-notes/DeveloperNotes'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/developer-notes">
      <DeveloperNotes/>
    </PageNextJs>
  );
};

export default Page;

export { base as getServerSideProps } from 'src/server/getServerSideProps/main';
