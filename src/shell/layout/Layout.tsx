// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

/* eslint-disable consistent-default-export-name/default-export-match-filename */
import React from 'react';

import type { Props } from './types';

import HeaderAlert from 'src/shell/header/HeaderAlert';
import HeaderDesktop from 'src/shell/header/HeaderDesktop';
import HeaderMobile from 'src/shell/header/HeaderMobile';

import AppErrorBoundary from 'src/shared/errors/AppErrorBoundary';
import { useRouter } from 'src/shared/router/useRouter';

import * as Layout from './components';

const HIDE_TOP_SEARCH_PATHS = [ '/learn', '/developers', '/bug-bounty', '/accounts', '/gas-tracker' ] as const;

const LayoutDefault = ({ children }: Props) => {
  const { pathname } = useRouter();
  const hideSearchBar = HIDE_TOP_SEARCH_PATHS.some((path) => pathname === path || pathname.startsWith(`${ path }/`));

  return (
    <Layout.Root content={ children }>
      <Layout.Container>
        <Layout.TopRow/>
        <Layout.NavBar/>
        <HeaderMobile hideSearchButton={ hideSearchBar }/>
        <Layout.MainArea>
          <Layout.SideBar/>
          <Layout.MainColumn>
            <HeaderAlert/>
            <HeaderDesktop hideSearchBar={ hideSearchBar }/>
            <AppErrorBoundary>
              <Layout.Content>
                { children }
              </Layout.Content>
            </AppErrorBoundary>
          </Layout.MainColumn>
        </Layout.MainArea>
        <Layout.Footer/>
      </Layout.Container>
    </Layout.Root>
  );
};

export default LayoutDefault;
