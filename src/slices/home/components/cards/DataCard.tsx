// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import ContentCard from './ContentCard';

type Props = {
  title: React.ReactNode;
  action?: React.ReactNode;
  value?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
};

const DataCard = ({ title, action, value, children, footer }: Props) => {
  return (
    <ContentCard p={{ base: 4, lg: 5 }} h="100%">
      <Flex alignItems="center" justifyContent="space-between" gap={ 3 } mb={ 2 }>
        <Flex as="span" alignItems="center" gap={ 1 } fontSize="sm" color="text.secondary" fontWeight={ 500 } minW={ 0 }>
          { typeof title === 'string' ? <Text as="span">{ title }</Text> : title }
        </Flex>
        { action }
      </Flex>
      { value !== undefined && value !== null ? (
        <Box fontSize={{ base: '1.45rem', lg: '1.6rem' }} fontWeight={ 600 } lineHeight="1.3" mb={ children ? 3 : 0 }>
          { value }
        </Box>
      ) : null }
      { children }
      { footer ? (
        <Text mt={ 3 } fontSize="xs" color="text.secondary">
          { footer }
        </Text>
      ) : null }
    </ContentCard>
  );
};

export default React.memo(DataCard);
