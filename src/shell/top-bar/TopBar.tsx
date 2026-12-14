// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex, Box, HStack } from '@chakra-ui/react';
import React from 'react';

import { CONTENT_MAX_WIDTH } from 'src/shell/layout/utils';

import NetworkLogo from 'src/slices/chain/logo/NetworkLogo';
import TestnetBadge from 'src/slices/chain/TestnetBadge';
import { useExplorerModeOptional } from 'src/slices/home/hooks/useExplorerMode';
import useExplorerModeChange from 'src/slices/home/hooks/useExplorerModeChange';
import ModeSegment from 'src/slices/home/pages/index/ModeSegment';

import UserWalletDesktop from 'src/features/account/components/user-profile/wallet/UserWalletDesktop';

import config from 'src/config';
import { LanguageSwitcher } from 'src/shared/i18n';

import ThemeToggle from './ThemeToggle';

const isHorizontal = config.shell.navigation.layout === 'horizontal';

const TopBar = () => {
  const explorerMode = useExplorerModeOptional();
  const handleModeChange = useExplorerModeChange();

  return (
    <Box
      bgColor={{ _light: 'theme.topbar.bg._light', _dark: 'theme.topbar.bg._dark' }}
      position="sticky"
      top={ 0 }
      zIndex="sticky"
      left={ 0 }
      width="100%"
      maxWidth="100%"
      display={{ base: 'none', lg: 'block' }}
    >
      <Flex
        py={{ base: 2, lg: 2 }}
        px={{ base: 3, lg: 6 }}
        minH={{ lg: isHorizontal ? '48px' : '56px' }}
        m="0 auto"
        justifyContent="space-between"
        alignItems="center"
        maxW={ `${ CONTENT_MAX_WIDTH }px` }
        gap={ 3 }
      >
        <HStack gap={ 2 } flexShrink={ 0 } minW={ 0 }>
          <NetworkLogo logoHeight={{ base: '24px', lg: '28px' }}/>
          <TestnetBadge/>
        </HStack>

        <HStack
          display={{ base: 'none', lg: 'flex' }}
          alignItems="center"
          justifyContent="flex-end"
          gap={ 2 }
          minW={ 0 }
        >
          { config.features.connectWallet.isEnabled && (
            <UserWalletDesktop buttonSize="sm"/>
          ) }
          { explorerMode && (
            <ModeSegment mode={ explorerMode.mode } onChange={ handleModeChange }/>
          ) }
          <LanguageSwitcher/>
          <ThemeToggle/>
        </HStack>
      </Flex>
    </Box>
  );
};

export default React.memo(TopBar);
