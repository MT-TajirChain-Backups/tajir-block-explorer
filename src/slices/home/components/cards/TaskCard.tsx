// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex, Text, chakra } from '@chakra-ui/react';
import React from 'react';

import type { IconName } from 'src/sprite/SpriteIcon';
import SpriteIcon from 'src/sprite/SpriteIcon';

type Props = {
  icon: IconName;
  title: string;
  description: string;
  cta: string;
  onClick?: () => void;
  children?: React.ReactNode;
};

const TaskCard = ({ icon, title, description, cta, onClick, children }: Props) => {
  return (
    <chakra.button
      type="button"
      onClick={ onClick }
      textAlign="start"
      p="16px"
      h="100%"
      w="100%"
      cursor="pointer"
      bg={{ _light: '#FFFFFF', _dark: '#131415' }}
      borderWidth="1px"
      borderColor="border.divider"
      borderRadius="12px"
      _hover={{ borderColor: '#0a7861' }}
      display="flex"
      flexDirection="column"
      gap="6px"
    >
      <Flex
        alignItems="center"
        justifyContent="center"
        boxSize="32px"
        borderRadius="8px"
        bg="rgba(10, 120, 97, 0.10)"
        color="#0a7861"
      >
        <SpriteIcon name={ icon } boxSize="15px"/>
      </Flex>
      <Text as="h3" fontSize="0.98rem" fontWeight={ 600 } lineHeight="1.25" letterSpacing="-0.01em" _rtl={{ letterSpacing: 0 }}>
        { title }
      </Text>
      <Text fontSize="13px" color="text.secondary" flexGrow={ 1 }>
        { description }
      </Text>
      { children || (
        <Flex as="span" alignItems="center" gap="4px" fontSize="13px" fontWeight={ 600 } color="#0a7861" mt="6px">
          { cta }
          <SpriteIcon name="arrows/east" boxSize="12px"/>
        </Flex>
      ) }
    </chakra.button>
  );
};

export default React.memo(TaskCard);
