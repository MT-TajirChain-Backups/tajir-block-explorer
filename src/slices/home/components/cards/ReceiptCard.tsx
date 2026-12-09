// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, type BoxProps } from '@chakra-ui/react';
import React from 'react';

import ContentCard from './ContentCard';

const ReceiptCard = ({ children, ...props }: BoxProps) => {
  return (
    <ContentCard overflow="hidden" { ...props }>
      <Box>{ children }</Box>
    </ContentCard>
  );
};

export default React.memo(ReceiptCard);
