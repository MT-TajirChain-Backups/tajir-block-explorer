// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import type { Props } from 'src/server/getServerSideProps/handlers';
import PageNextJs from 'src/server/PageNextJs';

const L1HolderToken = dynamic(() => import('src/features/l1-holders/pages/details/L1HolderToken'), { ssr: false });

const Page: NextPage<Props> = (props: Props) => {
  return (
    <PageNextJs pathname="/l1-holders/[hash]" query={ props.query }>
      <L1HolderToken/>
    </PageNextJs>
  );
};

export default Page;

export { l1Holders as getServerSideProps } from 'src/server/getServerSideProps/main';
