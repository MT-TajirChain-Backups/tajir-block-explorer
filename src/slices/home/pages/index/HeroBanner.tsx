// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// we use custom heading size for hero banner
// eslint-disable-next-line no-restricted-imports
import { Box, Flex, Heading, Text } from '@chakra-ui/react';
import React from 'react';

import SearchBar from 'src/slices/search/components/search-bar/SearchBarDesktop';
import SearchBarMobile from 'src/slices/search/components/search-bar/SearchBarMobile';

import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';

import { focusHeroSearch } from '../../utils/focus-hero-search';

// Match tjrscan-frontend/pro.css .hero
export const TJRSCAN_HERO_BG = 'linear-gradient(115deg,#06110e 0%,#0b2019 55%,#11352b 100%)';

const HeroBanner = () => {
  const { t, isRtl } = useLocale();
  const router = useRouter();

  React.useEffect(() => {
    const focus = router.query.focus;
    if (focus !== 'search') {
      return;
    }
    focusHeroSearch();
    router.replace({ pathname: '/' }, { shallow: true });
  }, [ router ]);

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
      css={{
        WebkitTapHighlightColor: 'transparent',
        '&::selection, & *::selection': {
          background: 'rgba(127, 224, 200, 0.28)',
          color: '#ffffff',
        },
      }}
    >
      <Flex
        direction="column"
        alignItems="flex-start"
        textAlign="start"
        gap={ 2 }
        px={{ base: 4, lg: 6 }}
        pt={{ base: '28px', lg: '28px' }}
        pb={{ base: '22px', lg: '22px' }}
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
          fontSize={{ base: '1.35rem', lg: '1.6rem' }}
          lineHeight="32px"
          fontWeight={ 600 }
          color="white"
          letterSpacing={ isRtl ? 0 : '-0.01em' }
          maxW="100%"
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

        <Box
          w="100%"
          maxW="720px"
          mt={ 1 }
          display={{ base: 'flex', lg: 'none' }}
          data-hero-search-slot="mobile"
        >
          <SearchBarMobile isHeroBanner/>
        </Box>
        <Box
          w="100%"
          maxW="720px"
          mt={ 1 }
          display={{ base: 'none', lg: 'flex' }}
          data-hero-search-slot="desktop"
        >
          <SearchBar isHeroBanner/>
        </Box>
        <Box minH="20px" fontSize="13px" lineHeight="20px" color="#7fe0c8" aria-live="polite"/>
      </Flex>
    </Box>
  );
};

export default React.memo(HeroBanner);
