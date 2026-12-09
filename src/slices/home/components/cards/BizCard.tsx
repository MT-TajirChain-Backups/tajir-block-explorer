// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Text } from '@chakra-ui/react';
import React from 'react';

import ContentCard from './ContentCard';

type Props = {
  title: string;
  description: string;
};

const BizCard = ({ title, description }: Props) => {
  return (
    <ContentCard p={{ base: 4, lg: 5 }} h="100%">
      <Text fontSize="md" fontWeight={ 700 } mb={ 2 } lineHeight="short">
        { title }
      </Text>
      <Text fontSize="sm" color="text.secondary">
        { description }
      </Text>
    </ContentCard>
  );
};

export default React.memo(BizCard);
