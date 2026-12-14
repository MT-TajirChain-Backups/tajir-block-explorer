// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { chakra } from '@chakra-ui/react';
import React from 'react';

import type { NavItem } from '../types';

import { route } from 'src/shared/router/routes';

import { Link } from 'src/toolkit/chakra/link';

import LightningLabel from '../LightningLabel';
import NavLinkIcon from '../NavLinkIcon';
import { isInternalItem } from '../useNavItems';
import { checkRouteHighlight } from '../utils';

interface Props {
  className?: string;
  item: NavItem;
  noIcon?: boolean;
  isDropdownItem?: boolean;
}

const NavLink = ({ className, item, noIcon, isDropdownItem }: Props) => {
  const isInternalLink = isInternalItem(item);

  const isActive = 'isActive' in item && item.isActive;

  const isHighlighted = checkRouteHighlight(item);

  let linkWidth: string | undefined = '224px';
  if (noIcon) {
    linkWidth = 'fit-content';
  } else if (isDropdownItem) {
    linkWidth = '196px';
  }

  let linkPx: number | string = 2;
  if (noIcon) {
    linkPx = 2.5;
  } else if (isDropdownItem) {
    linkPx = 1.5;
  }

  let linkPy: number | string = '9px';
  if (noIcon) {
    linkPy = 1.5;
  } else if (isDropdownItem) {
    linkPy = '6px';
  }

  return (
    <chakra.li
      listStyleType="none"
    >
      <Link
        className={ className }
        href={ isInternalLink ? route(item.nextRoute) : item.url }
        external={ !isInternalLink }
        display="flex"
        alignItems="center"
        variant="navigation"
        { ...(isActive ? { 'data-selected': true } : {}) }
        w={ linkWidth }
        minH={ isDropdownItem ? '40px' : undefined }
        px={ linkPx }
        py={ linkPy }
        textStyle="sm"
        fontWeight={ 500 }
        borderRadius="8px"
      >
        { !noIcon && (
          <NavLinkIcon
            item={ item }
            mr={ isDropdownItem ? 2 : 3 }
            boxSize={ isDropdownItem ? '24px' : '30px' }
          />
        ) }
        <chakra.span>{ item.text }</chakra.span>
        { isHighlighted && (
          <LightningLabel
            iconColor={ isActive ? 'link.navigation.bg.selected' : 'link.navigation.bg.group' }
            position={{ lg: 'static' }}
            ml={{ lg: '2px' }}
            isCollapsed={ false }
          />
        ) }
      </Link>
    </chakra.li>
  );
};

export default React.memo(chakra(NavLink));
