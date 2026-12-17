// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex, chakra } from '@chakra-ui/react';
import React from 'react';

import config from 'src/config';

interface Props {
  className?: string;
  children: React.ReactNode;
  // Boolean props survive chakra() style extraction; style overrides do not.
  noPadding?: boolean;
}

const MainColumn = ({ children, className, noPadding }: Props) => {
  const isHorizontal = config.shell.navigation.layout === 'horizontal';

  return (
    <Flex
      className={ className }
      flexDir="column"
      flexGrow={ 1 }
      w="100%"
      minW={ 0 }
      maxW="100%"
      paddingX={ noPadding ? 0 : { base: 3, lg: isHorizontal ? 5 : 12 } }
      paddingRight={ noPadding ? 0 : { '2xl': isHorizontal ? 5 : 6 } }
      paddingTop={ noPadding ? 0 : { base: '12px', lg: isHorizontal ? '22px' : 6 } }
      paddingBottom={ noPadding ? 0 : 8 }
    >
      { children }
    </Flex>
  );
};

export default React.memo(chakra(MainColumn));
