// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { VStack, Flex, Box } from '@chakra-ui/react';
import React from 'react';

import type { FeaturedNetwork, NetworkGroup } from './types';

import config from 'src/config';

import { PopoverBody, PopoverContent } from 'src/toolkit/chakra/popover';
import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'src/toolkit/chakra/tabs';

import ChainMenuLink from './ChainMenuLink';

interface Props {
  tabs: Array<NetworkGroup>;
  items?: Array<FeaturedNetwork>;
}

const ChainMenuContent = ({ items, tabs }: Props) => {
  const selectedNetwork = items?.find(({ isActive }) => isActive);
  const defaultTab = tabs.find((tab) => selectedNetwork?.group === tab);

  const [ value, setValue ] = React.useState<NetworkGroup>(defaultTab ?? 'Mainnets');

  const handleTabChange = React.useCallback(({ value }: { value: string }) => {
    setValue(value as NetworkGroup);
  }, []);

  const content = (() => {
    if (!items || items.length === 0) {
      return (
        <>
          <Flex alignItems="center">
            <Flex h="32px" w="105px" bgColor={{ base: 'blackAlpha.50', _dark: 'whiteAlpha.50' }} borderRadius="base" px={ 4 } py={ 2 }>
              <Skeleton loading h="16px" w="100%"/>
            </Flex>
            <Skeleton loading h="16px" w="68px" mx={ 4 }/>
            <Skeleton loading h="16px" w="45px" mx={ 4 }/>
          </Flex>
          <Flex mt={ 3 } flexDir="column" rowGap={ 2 }>
            <Flex mx={ 3 } my={ 2 } alignItems="center">
              <Skeleton loading h="30px" w="30px" borderRadius="full"/>
              <Skeleton loading h="16px" w="120px" ml={ 3 }/>
            </Flex>
            <Flex mx={ 3 } my={ 2 } alignItems="center">
              <Skeleton loading h="30px" w="30px" borderRadius="full"/>
              <Skeleton loading h="16px" w="180px" ml={ 3 }/>
            </Flex>
            <Flex mx={ 3 } my={ 2 } alignItems="center">
              <Skeleton loading h="30px" w="30px" borderRadius="full"/>
              <Skeleton loading h="16px" w="150px" ml={ 3 }/>
            </Flex>
          </Flex>
        </>
      );
    }

    if (tabs.length === 1) {
      return (
        <VStack as="ul" gap={ 1 } alignItems="stretch" overflowY="auto" maxH="516px">
          { items
            .filter((network) => network.group === tabs[0])
            .map((network) => (
              <ChainMenuLink
                key={ network.title }
                { ...network }
              />
            )) }
        </VStack>
      );
    }

    if (config.shell.topBar.chainMenu.mode === 'list') {
      return (
        <VStack overflowY="auto" maxH="516px" alignItems="stretch" gap={ 3 }>
          { tabs.map((tab) => {
            return (
              <Box key={ tab }>
                <VStack as="ul" gap={ 1 } alignItems="stretch">
                  { items
                    .filter((network) => network.group === tab)
                    .map((network) => (
                      <ChainMenuLink
                        key={ network.title }
                        { ...network }
                      />
                    )) }
                </VStack>
              </Box>
            );
          }) }
        </VStack>
      );
    }

    return (
      <TabsRoot
        variant="segmented"
        width="full"
        fitted
        size="sm"
        lazyMount
        value={ value }
        onValueChange={ handleTabChange }
      >
        { tabs.length > 1 && (
          <TabsList mb={ 2 } width="full">
            { tabs.map((tab) => (
              <TabsTrigger
                key={ tab }
                textTransform="capitalize"
                value={ tab }
              >
                { tab }
              </TabsTrigger>
            )) }
          </TabsList>
        ) }
        <Box>
          { tabs.map((tab) => (
            <TabsContent key={ tab } value={ tab } p={ 0 }>
              <VStack as="ul" gap={ 1 } alignItems="stretch" overflowY="auto" maxH="516px">
                { items
                  .filter((network) => network.group === tab)
                  .map((network) => (
                    <ChainMenuLink
                      key={ network.title }
                      { ...network }
                    />
                  )) }
              </VStack>
            </TabsContent>
          )) }
        </Box>
      </TabsRoot>
    );
  })();

  return (
    <PopoverContent w="200px" maxH="unset">
      <PopoverBody p={ 2 }>
        { content }
      </PopoverBody>
    </PopoverContent>
  );
};

export default React.memo(ChainMenuContent);
