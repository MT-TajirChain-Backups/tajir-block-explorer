// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex, chakra } from '@chakra-ui/react';
import React from 'react';

import config from 'src/config';

import { CONTENT_MAX_WIDTH } from '../utils';

interface Props {
  children: React.ReactNode;
  className?: string;
  // Boolean props survive chakra() style extraction; style overrides do not.
  fullWidth?: boolean;
}

const TOP_BAR_HEIGHT = 36;
const HORIZONTAL_NAV_BAR_HEIGHT = config.shell.navigation.layout === 'horizontal' ? 49 : 0;

const MainArea = ({ children, className, fullWidth }: Props) => {
  return (
    <Flex
      className={ className }
      w="100%"
      maxW={ fullWidth ? '100%' : `${ CONTENT_MAX_WIDTH }px` }
      m={ fullWidth ? 0 : '0 auto' }
      minH={{
        base: `calc(100vh - ${ TOP_BAR_HEIGHT }px)`,
        lg: `calc(100vh - ${ TOP_BAR_HEIGHT + HORIZONTAL_NAV_BAR_HEIGHT }px)`,
      }}
      alignItems="stretch"
    >
      { children }
    </Flex>
  );
};

export default React.memo(chakra(MainArea));
