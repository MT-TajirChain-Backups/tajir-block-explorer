// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, type BoxProps } from '@chakra-ui/react';
import React from 'react';

const ContentCard = ({ children, ...props }: BoxProps) => {
  return (
    <Box
      bg={{ _light: '#FFFFFF', _dark: '#131415' }}
      borderWidth="1px"
      borderColor="border.divider"
      borderRadius="xl"
      boxShadow={{ _light: 'card', _dark: 'card-dark' }}
      { ...props }
    >
      { children }
    </Box>
  );
};

export default React.memo(ContentCard);
