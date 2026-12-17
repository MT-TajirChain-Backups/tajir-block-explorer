// SPDX-License-Identifier: LicenseRef-Blockscout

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
      borderColor={{ _light: 'rgba(14, 30, 25, 0.22)', _dark: 'rgba(255, 255, 255, 0.16)' }}
      borderRadius="12px"
      boxShadow={{
        _light: '0 1px 2px rgba(14, 30, 25, 0.06), 0 8px 18px rgba(14, 30, 25, 0.08)',
        _dark: '0 8px 18px rgba(0, 0, 0, 0.45)',
      }}
      { ...props }
    >
      { children }
    </Box>
  );
};

export default React.memo(ContentCard);
