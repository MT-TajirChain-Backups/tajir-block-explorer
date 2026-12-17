// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, HStack } from '@chakra-ui/react';
import React from 'react';

import ThemeToggle from 'src/shell/top-bar/ThemeToggle';

import NetworkLogo from 'src/slices/chain/logo/NetworkLogo';
import TestnetBadge from 'src/slices/chain/TestnetBadge';
import { useExplorerModeOptional } from 'src/slices/home/hooks/useExplorerMode';
import useExplorerModeChange from 'src/slices/home/hooks/useExplorerModeChange';
import ModeSegment from 'src/slices/home/pages/index/ModeSegment';
import SearchBarMobile from 'src/slices/search/components/search-bar/SearchBarMobile';

import UserWalletMobile from 'src/features/account/components/user-profile/wallet/UserWalletMobile';

import config from 'src/config';
import { LanguageSwitcher, useLocale } from 'src/shared/i18n';
import { route } from 'src/shared/router/routes';
import { useRouter } from 'src/shared/router/useRouter';

import { Link } from 'src/toolkit/chakra/link';
import { useIsSticky } from 'src/toolkit/hooks/useIsSticky';

type Props = {
  hideSearchButton?: boolean;
  onGoToSearchResults?: (searchTerm: string) => void;
};

type NavLinkItem = {
  text: string;
  href: string;
  active: boolean;
};

const HeaderMobile = ({ hideSearchButton, onGoToSearchResults }: Props) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isSticky = useIsSticky(ref, 5);
  const { t } = useLocale();
  const router = useRouter();
  const pathname = router.pathname;
  const explorerMode = useExplorerModeOptional();
  const handleModeChange = useExplorerModeChange();
  const isAdvanced = explorerMode?.isAdvanced ?? false;

  const links: Array<NavLinkItem> = [
    { text: t('home'), href: route({ pathname: '/' }), active: pathname === '/' },
    {
      text: t('txs'),
      href: route({ pathname: '/txs' }),
      active: pathname === '/txs' || pathname === '/tx/[hash]' || pathname === '/chain/[chain_slug_or_id]/tx/[hash]',
    },
    isAdvanced ? {
      text: t('blocks'),
      href: route({ pathname: '/blocks' }),
      active: pathname === '/blocks' || pathname === '/block/[height_or_hash]' || pathname === '/chain/[chain_slug_or_id]/block/[height_or_hash]',
    } : null,
    {
      text: t('tokens'),
      href: route({ pathname: '/tokens' }),
      active: pathname === '/tokens' || pathname.startsWith('/token/'),
    },
    !config.chain.isTestnet ? {
      text: t('verified'),
      href: route({ pathname: '/verified' }),
      active: pathname === '/verified' || pathname === '/verified/[id]',
    } : null,
    {
      text: t('stats'),
      href: route({ pathname: '/stats' }),
      active: pathname.startsWith('/stats'),
    },
    {
      text: t('d3'),
      href: route({ pathname: '/bridge' }),
      active: pathname === '/bridge',
    },
    isAdvanced ? {
      text: t('developers'),
      href: route({ pathname: '/developers' }),
      active: pathname.startsWith('/developers') || pathname.startsWith('/api-docs'),
    } : null,
    {
      text: t('learn'),
      href: route({ pathname: '/learn' }),
      active: pathname.startsWith('/learn'),
    },
  ].filter((item): item is NavLinkItem => Boolean(item));

  return (
    <Box
      ref={ ref }
      bgColor={{ _light: '#ffffff', _dark: '#131716' }}
      display={{ base: 'block', lg: 'none' }}
      position="sticky"
      top="-1px"
      left={ 0 }
      zIndex="sticky2"
      pt="1px"
      borderBottomWidth="1px"
      borderColor="border.divider"
      maxW="100vw"
    >
      <Flex
        as="header"
        px={ 4 }
        py={ 2 }
        w="100%"
        alignItems="center"
        gap="14px"
        minW={ 0 }
        flexWrap="wrap"
        transitionProperty="box-shadow"
        transitionDuration="slow"
        boxShadow={ isSticky ? 'md' : 'none' }
      >
        <HStack gap={ 1.5 } flexShrink={ 0 } minW={ 0 }>
          <NetworkLogo logoHeight="28px"/>
          <TestnetBadge/>
        </HStack>

        <Flex
          ms="auto"
          minW={ 0 }
          gap={ 1.5 }
          alignItems="center"
          justifyContent="flex-end"
          flexWrap="wrap"
        >
          { explorerMode && (
            <ModeSegment mode={ explorerMode.mode } onChange={ handleModeChange }/>
          ) }
          { !hideSearchButton && <SearchBarMobile onGoToSearchResults={ onGoToSearchResults }/> }
          { config.features.connectWallet.isEnabled && <UserWalletMobile/> }
          <LanguageSwitcher compact/>
          <ThemeToggle/>
        </Flex>

        <Flex
          as="nav"
          aria-label="main"
          order={ 3 }
          flexBasis="100%"
          gap="2px"
          overflowX="auto"
          minW={ 0 }
          css={{ scrollbarWidth: 'none' }}
        >
          { links.map((item) => (
            <Link
              key={ item.href }
              href={ item.href }
              noIcon
              flexShrink={ 0 }
              px="10px"
              py="6px"
              borderRadius="8px"
              fontSize="14px"
              fontWeight={ item.active ? 600 : 500 }
              lineHeight="1.2"
              whiteSpace="nowrap"
              bg={ item.active ? { _light: 'rgba(10, 120, 97, 0.10)', _dark: 'rgba(44, 187, 155, 0.13)' } : 'transparent' }
              color={ item.active ?
                { _light: '#0a7861', _dark: '#2cbb9b' } :
                { _light: '#56625e', _dark: '#9aa3a0' } }
              _hover={{
                textDecoration: 'none',
                color: item.active ?
                  { _light: '#0a7861', _dark: '#2cbb9b' } :
                  { _light: '#0c1412', _dark: '#f1f3f0' },
                bg: item.active ?
                  { _light: 'rgba(10, 120, 97, 0.10)', _dark: 'rgba(44, 187, 155, 0.13)' } :
                  { _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' },
              }}
            >
              { item.text }
            </Link>
          )) }
        </Flex>
      </Flex>
    </Box>
  );
};

export default React.memo(HeaderMobile);
