// SPDX-License-Identifier: LicenseRef-Blockscout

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
  void fullWidth;
  return (
    <Box
      className={ className }
      w="100%"
      minWidth={ 0 }
      maxWidth="100%"
      overflowX="hidden"
      m="0 auto"
      bgColor="bg.primary"
    >
      { children }
    </Box>
  );
};

export default React.memo(chakra(Container));
