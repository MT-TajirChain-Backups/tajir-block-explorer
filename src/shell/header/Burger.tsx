// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex } from '@chakra-ui/react';
import React from 'react';

import NavigationMobile from 'src/shell/navigation/mobile/NavigationMobile';

import NetworkLogo from 'src/slices/chain/logo/NetworkLogo';
import TestnetBadge from 'src/slices/chain/TestnetBadge';

import RollupStageBadge from 'src/features/rollup/common/components/RollupStageBadge';

import SpriteIcon from 'src/sprite/SpriteIcon';

import { DrawerBody, DrawerContent, DrawerRoot, DrawerTrigger } from 'src/toolkit/chakra/drawer';
import { IconButton } from 'src/toolkit/chakra/icon-button';
import { useDisclosure } from 'src/toolkit/hooks/useDisclosure';

interface Props {
  isMarketplaceAppPage?: boolean;
}

const Burger = ({ isMarketplaceAppPage }: Props) => {
  const { open, onOpen, onClose, onOpenChange } = useDisclosure();

  return (
    <DrawerRoot
      open={ open }
      onOpenChange={ onOpenChange }
      placement="start"
      lazyMount={ false }
    >
      <DrawerTrigger>
        <IconButton onClick={ onOpen } p={ 2 } aria-label="Menu button">
          <SpriteIcon
            name="burger"
            boxSize={ 6 }
            display="block"
            color={{ _light: 'gray.600', _dark: 'white' }}
          />
        </IconButton>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerBody display="flex" flexDirection="column" overflowX="hidden" overflowY="auto" pt={ 5 } pb={ 4 }>
          <Flex alignItems="center" gap={ 2 } mb={ 1 } flexWrap="wrap">
            <NetworkLogo logoHeight="28px"/>
            <TestnetBadge/>
            <RollupStageBadge/>
          </Flex>
          <NavigationMobile onNavLinkClick={ onClose } isMarketplaceAppPage={ isMarketplaceAppPage }/>
        </DrawerBody>
      </DrawerContent>
    </DrawerRoot>
  );
};

export default Burger;
