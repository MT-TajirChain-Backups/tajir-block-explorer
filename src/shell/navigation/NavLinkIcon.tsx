// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { chakra } from '@chakra-ui/react';
import React from 'react';

import type { NavItem, NavGroupItem } from './types';

import SpriteIcon from 'src/sprite/SpriteIcon';

interface Props {
  className?: string;
  item: NavItem | NavGroupItem;
  boxSize?: string | number;
}

const NavLinkIcon = ({ item, className, boxSize = '30px' }: Props) => {
  const size = typeof boxSize === 'number' ? boxSize : Number.parseInt(String(boxSize), 10) || 30;

  if ('icon' in item && item.icon) {
    return <SpriteIcon className={ className } name={ item.icon } boxSize={ boxSize } flexShrink={ 0 } fill="currentColor"/>;
  }
  if ('iconComponent' in item && item.iconComponent) {
    const IconComponent = item.iconComponent;
    return <IconComponent className={ className } size={ size }/>;
  }

  return null;
};

export default chakra(NavLinkIcon);
