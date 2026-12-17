// SPDX-License-Identifier: LicenseRef-Blockscout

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
    <ContentCard p="16px" h="100%">
      <Text as="h3" fontSize="0.98rem" fontWeight={ 600 } mb={ 1 } lineHeight="1.25" letterSpacing="-0.01em" _rtl={{ letterSpacing: 0 }}>
        { title }
      </Text>
      <Text fontSize="13px" color="text.secondary">
        { description }
      </Text>
    </ContentCard>
  );
};

export default React.memo(BizCard);
