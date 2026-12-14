// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, type BoxProps } from '@chakra-ui/react';
import React from 'react';

type Props = BoxProps & {
  isLast?: boolean;
};

const ListRow = ({ children, isLast, ...props }: Props) => {
  return (
    <Box
      px={{ base: 3, lg: 4 }}
      py={{ base: 3, lg: 3.5 }}
      borderBottomWidth={ isLast ? 0 : '1px' }
      borderColor="border.divider"
      transitionProperty="background-color"
      transitionDuration="fast"
      _hover={{ bg: 'table.row.hover' }}
      _last={ isLast === undefined ? { borderBottomWidth: 0 } : undefined }
      { ...props }
    >
      { children }
    </Box>
  );
};

export default React.memo(ListRow);
