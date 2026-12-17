// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, chakra } from '@chakra-ui/react';
import React from 'react';

interface Props {
  className?: string;
  children: React.ReactNode;
}

const Content = ({ children, className }: Props) => {
  return (
    <Box as="main" flexGrow={ 1 } className={ className } minW={ 0 } maxW="100%" overflowX="auto">
      { children }
    </Box>
  );
};

export default React.memo(chakra(Content));
