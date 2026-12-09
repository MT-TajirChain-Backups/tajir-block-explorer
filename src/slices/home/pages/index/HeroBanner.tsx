// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// we use custom heading size for hero banner
// eslint-disable-next-line no-restricted-imports
import { Box, Flex, Heading, Text } from '@chakra-ui/react';
import React from 'react';

import { useExplorerModeOptional } from 'src/slices/home/hooks/useExplorerMode';
import SearchBar from 'src/slices/search/components/search-bar/SearchBarDesktop';
import SearchBarMobile from 'src/slices/search/components/search-bar/SearchBarMobile';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

// Match tjrscan-frontend/pro.css .hero
export const TJRSCAN_HERO_BG = 'linear-gradient(115deg,#06110e 0%,#0b2019 55%,#11352b 100%)';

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
  const explorerMode = useExplorerModeOptional();
  const { t, isRtl } = useLocale();
  const mode = explorerMode?.mode ?? 'simple';

  const showNetworkInfo = mode === 'advanced' &&
    config.slices.home.showNetworkInfo &&
    Boolean(config.chain.rpcUrls?.[0] || config.chain.id);

  return (
    <Box
      id="hero-search"
      as="section"
      w="100%"
      maxW="100%"
      background={ TJRSCAN_HERO_BG }
      borderBottomWidth="1px"
      borderBottomColor="rgba(255,255,255,0.08)"
      borderRadius={ 0 }
      overflow="hidden"
    >
      <Flex
        direction="column"
        alignItems="flex-start"
        textAlign="start"
        gap={ 2 }
        px={{ base: 4, lg: 6 }}
        pt={{ base: '28px', lg: '56px' }}
        pb={{ base: '22px', lg: '48px' }}
        maxW="1200px"
        mx="auto"
        w="100%"
      >
        <Text
          fontSize={ isRtl ? '14px' : '12px' }
          fontWeight={ 600 }
          letterSpacing={ isRtl ? 0 : '0.08em' }
          color="#F3CD52"
          textTransform={ isRtl ? 'none' : 'uppercase' }
        >
          { t('eyebrow') }
        </Text>

        <Heading
          as="h1"
          fontSize={{ base: '1.45rem', lg: '1.6rem' }}
          lineHeight="1.25"
          fontWeight={ 700 }
          color="white"
          letterSpacing={ isRtl ? 0 : '-0.01em' }
        >
          { t('h1Before') }{ ' ' }
          <Text as="span" color="#F3CD52">
            { t('h1Accent') }
          </Text>
        </Heading>

        <Text
          fontSize="14px"
          color="rgba(255,255,255,0.72)"
          maxW="80ch"
          mb={ 1 }
        >
          { t('lead') }
        </Text>

        <Box w="100%" maxW="720px" mt={ 1 } display={{ base: 'flex', lg: 'none' }}>
          <SearchBarMobile isHeroBanner/>
        </Box>
        <Box w="100%" maxW="720px" mt={ 1 } display={{ base: 'none', lg: 'flex' }}>
          <SearchBar isHeroBanner/>
        </Box>

        { showNetworkInfo && (
          <Flex
            direction={{ base: 'column', sm: 'row' }}
            gap={ 3 }
            w="100%"
            mt={ 2 }
          >
            { config.chain.rpcUrls?.[0] && (
              <Box
                bg="blackAlpha.400"
                backdropFilter="blur(12px)"
                borderRadius="md"
                border="1px solid"
                borderColor="whiteAlpha.200"
                py={ 2 }
                px={ 3 }
                textAlign="start"
                minW={ 0 }
                flex="1"
                maxW="420px"
              >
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
                  <CopyToClipboard text={ config.chain.rpcUrls[0] } boxSize={ 5 } ml={ 1 } flexShrink={ 0 }/>
                </Flex>
              </Box>
            ) }
            { config.chain.id && (
              <Box
                bg="blackAlpha.400"
                backdropFilter="blur(12px)"
                borderRadius="md"
                border="1px solid"
                borderColor="whiteAlpha.200"
                py={ 2 }
                px={ 3 }
                textAlign="start"
                minW="140px"
              >
                <Text fontSize="2xs" fontWeight="medium" color="whiteAlpha.600">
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
                  <CopyToClipboard text={ String(config.chain.id) } boxSize={ 5 } ml={ 1 }/>
                </Flex>
              </Box>
            ) }
          </Flex>
        ) }
      </Flex>
    </Box>
  );
};

export default React.memo(HeroBanner);
