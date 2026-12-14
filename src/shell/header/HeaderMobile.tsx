// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, HStack } from '@chakra-ui/react';
import React from 'react';

import ThemeToggle from 'src/shell/top-bar/ThemeToggle';

import NetworkLogo from 'src/slices/chain/logo/NetworkLogo';
import TestnetBadge from 'src/slices/chain/TestnetBadge';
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
      h="56px"
      borderBottomWidth="1px"
      borderColor="border.divider"
    >
      <Flex
        as="header"
        px={ 3 }
        py={ 2 }
        bgColor={{ _light: 'theme.topbar.bg._light', _dark: 'theme.topbar.bg._dark' }}
        w="100%"
        h="100%"
        alignItems="center"
        gap={ 2 }
        transitionProperty="box-shadow"
        transitionDuration="slow"
        boxShadow={ isSticky ? 'md' : 'none' }
      >
        <HStack gap={ 1.5 } flexShrink={ 0 } minW={ 0 }>
          <Burger/>
          <NetworkLogo logoHeight="24px"/>
          <TestnetBadge/>
        </HStack>

        <Flex flex="1" minW={ 0 }/>

        <HStack gap={ 2 } flexShrink={ 0 } alignItems="center">
          { !hideSearchButton && <SearchBarMobile onGoToSearchResults={ onGoToSearchResults }/> }
          { config.features.connectWallet.isEnabled && <UserWalletMobile/> }
          <ThemeToggle/>
        </HStack>
      </Flex>
    </Box>
  );
};

export default React.memo(HeaderMobile);
