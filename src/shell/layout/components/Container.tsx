// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, chakra } from '@chakra-ui/react';
import React from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  // Boolean props survive chakra() style extraction; style overrides do not.
  fullWidth?: boolean;
}

const Container = ({ children, className, fullWidth }: Props) => {
  return (
    <Box
      className={ className }
      w={ fullWidth ? '100%' : undefined }
      minWidth={ fullWidth ? '100%' : { base: '100%', lg: 'fit-content' } }
      maxWidth="100%"
      overflowX={ fullWidth ? 'hidden' : undefined }
      m="0 auto"
      bgColor="bg.primary"
    >
      { children }
    </Box>
  );
};

export default React.memo(chakra(Container));
