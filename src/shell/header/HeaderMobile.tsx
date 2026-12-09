// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex } from '@chakra-ui/react';
import React from 'react';

import ThemeToggle from 'src/shell/top-bar/ThemeToggle';

import SearchBarMobile from 'src/slices/search/components/search-bar/SearchBarMobile';

import UserWalletMobile from 'src/features/account/components/user-profile/wallet/UserWalletMobile';

import config from 'src/config';

import { useIsSticky } from 'src/toolkit/hooks/useIsSticky';

import Burger from './Burger';

type Props = {
  hideSearchButton?: boolean;
  onGoToSearchResults?: (searchTerm: string) => void;
};

const HeaderMobile = ({ hideSearchButton, onGoToSearchResults }: Props) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isSticky = useIsSticky(ref, 5);

  return (
    <Box
      ref={ ref }
      bgColor={{ _light: 'theme.topbar.bg._light', _dark: 'theme.topbar.bg._dark' }}
      display={{ base: 'block', lg: 'none' }}
      position="sticky"
      top="-1px"
      left={ 0 }
      zIndex="sticky2"
      pt="1px"
      height="56px"
      borderBottomWidth="1px"
      borderColor="border.divider"
    >
      <Flex
        as="header"
        paddingX={ 3 }
        paddingY={ 2 }
        bgColor={{ _light: 'theme.topbar.bg._light', _dark: 'theme.topbar.bg._dark' }}
        width="100%"
        alignItems="center"
        transitionProperty="box-shadow"
        transitionDuration="slow"
        boxShadow={ isSticky ? 'md' : 'none' }
      >
        <Burger/>
        <Box flexGrow={ 1 }/>
        <Flex columnGap={ 2 } alignItems="center">
          { !hideSearchButton && <SearchBarMobile onGoToSearchResults={ onGoToSearchResults }/> }
          { config.features.connectWallet.isEnabled && <UserWalletMobile/> }
          <ThemeToggle/>
        </Flex>
      </Flex>
    </Box>
  );
};

export default React.memo(HeaderMobile);
