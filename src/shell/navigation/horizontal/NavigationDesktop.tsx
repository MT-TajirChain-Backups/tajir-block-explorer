// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, chakra, Flex } from '@chakra-ui/react';
import React from 'react';

import { CONTENT_MAX_WIDTH } from 'src/shell/layout/utils';

import NavigationPromoBanner from '../promo-banner/NavigationPromoBanner';
import useNavItems, { isGroupItem } from '../useNavItems';
import NavLink from './NavLink';
import NavLinkGroup from './NavLinkGroup';

const NavigationDesktop = () => {
  const { mainNavItems } = useNavItems();

  return (
    <Box
      bgColor={{ _light: 'theme.topbar.bg._light', _dark: 'theme.topbar.bg._dark' }}
      borderColor="border.divider"
      borderBottomWidth="1px"
      position="sticky"
      top={{ base: 0, lg: '48px' }}
      zIndex="sticky2"
      display={{ base: 'none', lg: 'block' }}
    >
      <Flex
        alignItems="center"
        px={ 6 }
        py={ 1.5 }
        maxW={ `${ CONTENT_MAX_WIDTH }px` }
        m="0 auto"
        gap={ 3 }
      >
        <chakra.nav minW={ 0 } flex="1">
          <Flex as="ul" columnGap={ 1 } alignItems="center" flexWrap="wrap" justifyContent="flex-start">
            { mainNavItems.map((item) => {
              if (isGroupItem(item)) {
                return <NavLinkGroup key={ item.text } item={ item }/>;
              } else {
                return <NavLink key={ item.text } item={ item } noIcon py={ 1.5 } w="fit-content"/>;
              }
            }) }
          </Flex>
        </chakra.nav>
        <Flex gap={ 2 } _empty={{ display: 'none' }} flexShrink={ 0 } ml="auto">
          <NavigationPromoBanner/>
        </Flex>
      </Flex>
    </Box>
  );
};

export default React.memo(NavigationDesktop);
