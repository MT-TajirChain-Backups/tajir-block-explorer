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
      p={{ base: 4, lg: 5 }}
      h="100%"
      w="100%"
      cursor="pointer"
      bg={{ _light: '#FFFFFF', _dark: '#131415' }}
      borderWidth="1px"
      borderColor="border.divider"
      borderRadius="xl"
      transition="border-color 0.2s, box-shadow 0.2s"
      _hover={{ borderColor: 'green.500', boxShadow: 'sm' }}
      display="flex"
      flexDirection="column"
      gap={ 2 }
    >
      <Flex
        alignItems="center"
        justifyContent="center"
        boxSize="44px"
        borderRadius="xl"
        bg={{ _light: 'green.50', _dark: 'whiteAlpha.100' }}
        color="green.500"
      >
        <SpriteIcon name={ icon } boxSize={ 5 }/>
      </Flex>
      <Text fontSize="md" fontWeight={ 700 } lineHeight="short">
        { title }
      </Text>
      <Text fontSize="sm" color="text.secondary" flexGrow={ 1 }>
        { description }
      </Text>
      { children || (
        <Text fontSize="sm" fontWeight={ 600 } color="green.600" mt={ 1 }>
          { cta }
        </Text>
      ) }
    </chakra.button>
  );
};

export default React.memo(TaskCard);
