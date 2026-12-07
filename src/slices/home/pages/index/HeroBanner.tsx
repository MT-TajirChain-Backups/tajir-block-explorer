// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// we use custom heading size for hero banner
// eslint-disable-next-line no-restricted-imports
import { Box, Flex, Heading, Text } from '@chakra-ui/react';
import React from 'react';

import SearchBar from 'src/slices/search/components/search-bar/SearchBarDesktop';
import SearchBarMobile from 'src/slices/search/components/search-bar/SearchBarMobile';

import UserProfileDesktop from 'src/features/account/components/user-profile/UserProfileDesktop';
import AdBanner from 'src/features/ads/banner/components/AdBanner';
import RewardsButton from 'src/features/rewards/components/RewardsButton';

import config from 'src/config';
import useIsMobile from 'src/shared/hooks/useIsMobile';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

export const BACKGROUND_DEFAULT =
  'radial-gradient(103.03% 103.03% at 0% 0%, rgba(183, 148, 244, 0.8) 0%, rgba(0, 163, 196, 0.8) 100%), var(--chakra-colors-blue-400)';
const TEXT_COLOR_DEFAULT = 'white';
const BORDER_DEFAULT = 'none';

const copyableHoverStyle = {
  color: 'white',
  _before: {
    content: `" "`,
    position: 'absolute' as const,
    top: '-2px',
    left: '-8px',
    width: 'calc(100% + 12px)',
    height: 'calc(100% + 4px)',
    borderRadius: 'base',
    borderColor: 'green.600',
    borderWidth: '1px',
    borderStyle: 'dashed',
    bgColor: 'green.900',
    zIndex: -1,
  },
};

const HeroBanner = () => {

  const isMobile = useIsMobile();

  const background = {
    _light:
      config.slices.home.heroBanner?.background?.[0] ||
      BACKGROUND_DEFAULT,
    _dark:
      config.slices.home.heroBanner?.background?.[1] ||
      config.slices.home.heroBanner?.background?.[0] ||
      BACKGROUND_DEFAULT,
  };

  const textColor = {
    _light:
      // light mode
      config.slices.home.heroBanner?.text_color?.[0] ||
      TEXT_COLOR_DEFAULT,
    // dark mode
    _dark:
      config.slices.home.heroBanner?.text_color?.[1] ||
      config.slices.home.heroBanner?.text_color?.[0] ||
      TEXT_COLOR_DEFAULT,
  };

  const border = {
    _light:
      config.slices.home.heroBanner?.border?.[0] || BORDER_DEFAULT,
    _dark:
      config.slices.home.heroBanner?.border?.[1] || config.slices.home.heroBanner?.border?.[0] || BORDER_DEFAULT,
  };

  const text = (() => {
    if (config.slices.home.heroBanner?.text) {
      return config.slices.home.heroBanner.text;
    }

    return `${ config.chain.name } explorer`;
  })();

  const showNetworkInfo = config.slices.home.showNetworkInfo &&
    Boolean(config.chain.rpcUrls?.[0] || config.chain.id);

  return (
    <Flex
      w="100%"
      background={ background }
      border={ border }
      borderRadius="lg"
      p={{ base: 4, lg: 8 }}
      columnGap={ 8 }
      alignItems="center"
    >
      <Box flexGrow={ 1 } minW={ 0 }>
        <Flex mb={{ base: 2, lg: 3 }} justifyContent="space-between" alignItems="center" columnGap={ 2 }>
          <Heading
            as="h1"
            fontSize={{ base: '18px', lg: '30px' }}
            lineHeight={{ base: '24px', lg: '36px' }}
            fontWeight={{ base: 500, lg: 700 }}
            color={ textColor }
          >
            { text }
          </Heading>
          { config.shell.navigation.layout === 'vertical' && (
            <Box display={{ base: 'none', lg: 'flex' }} gap={ 2 }>
              { config.features.rewards.isEnabled && <RewardsButton variant="hero"/> }
              <UserProfileDesktop buttonVariant="hero"/>
            </Box>
          ) }
        </Flex>

        { showNetworkInfo && (
          <Flex
            display={{ base: 'flex', lg: 'none' }}
            direction="column"
            alignItems="stretch"
            gap={ 2 }
            mb={ 3 }
            w="100%"
            minW={ 0 }
            bg="blackAlpha.400"
            backdropFilter="blur(12px)"
            borderRadius="md"
            border="1px solid"
            borderColor="whiteAlpha.200"
            py={ 2 }
            px={ 3 }
          >
            { config.chain.rpcUrls?.[0] && (
              <Box minW={ 0 }>
                <Text fontSize="2xs" fontWeight="medium" color="whiteAlpha.600">
                  RPC URL
                </Text>
                <Flex
                  alignItems="center"
                  minW={ 0 }
                  borderRadius="md"
                  cursor="pointer"
                  position="relative"
                  color="white"
                  _hover={ copyableHoverStyle }
                >
                  <Text
                    fontSize="xs"
                    color="inherit"
                    minW={ 0 }
                    overflow="hidden"
                    textOverflow="ellipsis"
                    whiteSpace="nowrap"
                  >
                    { config.chain.rpcUrls[0] }
                  </Text>
                  <CopyToClipboard
                    text={ config.chain.rpcUrls[0] }
                    boxSize={ 5 }
                    ml={ 1 }
                    flexShrink={ 0 }
                  />
                </Flex>
              </Box>
            ) }

            { config.chain.id && (
              <Box minW={ 0 }>
                <Text fontSize="2xs" fontWeight="medium" color="whiteAlpha.600">
                  Chain ID
                </Text>
                <Flex
                  alignItems="center"
                  minW={ 0 }
                  borderRadius="md"
                  cursor="pointer"
                  position="relative"
                  color="white"
                  _hover={ copyableHoverStyle }
                >
                  <Text fontSize="xs" color="inherit">
                    { config.chain.id }
                  </Text>
                  <CopyToClipboard
                    text={ String(config.chain.id) }
                    boxSize={ 5 }
                    ml={ 1 }
                    flexShrink={ 0 }
                  />
                </Flex>
              </Box>
            ) }
          </Flex>
        ) }

        <Box display={{ base: 'flex', lg: 'none' }}>
          <SearchBarMobile isHeroBanner/>
        </Box>
        <Box display={{ base: 'none', lg: 'flex' }}>
          <SearchBar isHeroBanner/>
        </Box>
      </Box>

      { showNetworkInfo && (
        <Flex
          display={{ base: 'none', lg: 'flex' }}
          direction="column"
          justifyContent="center"
          alignItems="flex-start"
          flexShrink={ 0 }
          bg="blackAlpha.400"
          backdropFilter="blur(12px)"
          borderRadius="md"
          border="1px solid"
          borderColor="whiteAlpha.200"
          py={ 2.5 }
          px={ 4 }
          gap={ 2 }
          boxShadow="0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
        >
          { config.chain.rpcUrls?.[0] && (
            <Box>
              <Text fontSize="xs" fontWeight="normal" color="whiteAlpha.700">
                RPC URL
              </Text>
              <Flex
                alignItems="center"
                borderRadius="md"
                cursor="pointer"
                position="relative"
                color="white"
                _hover={ copyableHoverStyle }
              >
                <Text fontSize="xs" color="inherit" maxW="260px" overflow="hidden" textOverflow="ellipsis" whiteSpace="nowrap">
                  { config.chain.rpcUrls[0] }
                </Text>
                <CopyToClipboard
                  text={ config.chain.rpcUrls[0] }
                  boxSize={ 5 }
                  ml={ 1 }
                />
              </Flex>
            </Box>
          ) }

          { config.chain.id && (
            <Box>
              <Text fontSize="xs" fontWeight="normal" color="whiteAlpha.700">
                Chain ID
              </Text>
              <Flex
                alignItems="center"
                borderRadius="md"
                cursor="pointer"
                position="relative"
                color="white"
                _hover={ copyableHoverStyle }
              >
                <Text fontSize="xs" color="inherit">
                  { config.chain.id }
                </Text>
                <CopyToClipboard
                  text={ String(config.chain.id) }
                  boxSize={ 5 }
                  ml={ 1 }
                />
              </Flex>
            </Box>
          ) }
        </Flex>
      ) }

      { !isMobile && !showNetworkInfo && <AdBanner format="mobile" w="fit-content" flexShrink={ 0 } borderRadius="md" overflow="hidden"/> }
    </Flex>
  );
};

export default React.memo(HeroBanner);
