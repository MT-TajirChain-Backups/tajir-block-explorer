// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text, chakra } from '@chakra-ui/react';
import React from 'react';

import { CONTENT_MAX_WIDTH } from 'src/shell/layout/utils';

import { INVERT_FILTER } from 'src/slices/chain/logo/consts';

import config from 'src/config';
import type { MessageKey } from 'src/shared/i18n/dictionaries';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { route } from 'src/shared/router/routes';

import { useColorModeValue } from 'src/toolkit/chakra/color-mode';
import { Image } from 'src/toolkit/chakra/image';
import { Link } from 'src/toolkit/chakra/link';

const SITE_URL = 'https://tajirchain.com';
const PRIVACY_URL = 'https://www.tajirchain.com/privacy-policy';
const TERMS_URL = 'https://www.tajirchain.com/terms-and-conditions';

type FooterLink = {
  key?: MessageKey;
  text?: string;
  href: string;
  tone: 'nav' | 'link';
  external?: boolean;
};

const FOOTER_LINKS: Array<FooterLink> = [
  { key: 'learn', href: route({ pathname: '/learn' }), tone: 'nav' },
  { key: 'developers', href: route({ pathname: '/developers' }), tone: 'nav' },
  { key: 'bugBounty', href: route({ pathname: '/bug-bounty' }), tone: 'nav' },
  { key: 'handoff', href: route({ pathname: '/developer-notes' }), tone: 'nav' },
  { key: 'privacy', href: PRIVACY_URL, tone: 'link', external: true },
  { key: 'terms', href: TERMS_URL, tone: 'link', external: true },
  { text: 'tajirchain.com', href: SITE_URL, tone: 'link', external: true },
];

const Footer = () => {
  const { t } = useLocale();
  const iconSrc = useColorModeValue(
    config.chain.icon['default'],
    config.chain.icon.dark || config.chain.icon['default'],
  );

  return (
    <Box
      as="footer"
      mt="30px"
      borderTopWidth="1px"
      borderTopColor="border.divider"
      bgColor={{ _light: 'theme.topbar.bg._light', _dark: 'theme.topbar.bg._dark' }}
    >
      <Flex
        maxW={ `${ CONTENT_MAX_WIDTH }px` }
        m="0 auto"
        px={{ base: 4, lg: 6 }}
        py={{ base: 5, lg: '28px' }}
        gap={{ base: 4, lg: '18px' }}
        justifyContent="space-between"
        alignItems={{ base: 'flex-start', md: 'center' }}
        flexDirection={{ base: 'column', md: 'row' }}
        flexWrap="wrap"
        fontSize="13px"
        color="text.secondary"
        lineHeight="1.65"
      >
        <Flex
          direction="column"
          gap={ 1 }
          minW={ 0 }
          w={{ base: '100%', md: 'auto' }}
        >
          <Flex alignItems="center" gap="10px" minW={ 0 }>
            <chakra.a
              href={ route({ pathname: '/' }) }
              aria-label="TJRscan"
              flexShrink={ 0 }
              display="inline-flex"
              alignItems="center"
              lineHeight={ 0 }
            >
              <Image
                src={ iconSrc }
                alt=""
                boxSize="22px"
                objectFit="contain"
                filter={{ _dark: !config.chain.icon.dark ? INVERT_FILTER : undefined }}
              />
            </chakra.a>
            <Text as="span" fontSize="13px" lineHeight="1.35" minW={ 0 }>
              { t('foot') }
            </Text>
          </Flex>
          <chakra.small
            display="block"
            fontSize="12px"
            opacity={ 0.9 }
            ps="32px"
            lineHeight="1.45"
          >
            { t('legal') }
          </chakra.small>
          <Flex
            alignItems="center"
            gap={ 1.5 }
            ps="32px"
            fontSize="12px"
            color="text.secondary"
          >
            <Text as="span">{ t('poweredBy') }</Text>
            <Link
              href="https://www.blockscout.com"
              external
              noIcon
              variant="plain"
              display="inline-flex"
              alignItems="center"
              fontWeight={ 600 }
              color={{ _light: 'green.700', _dark: 'green.300' }}
              _hover={{ textDecoration: 'underline' }}
            >
              <Image
                src="https://res.cloudinary.com/dd98ifrkd/image/upload/v1789478275/Link_SVG_fubo1q.svg"
                alt="Blockscout"
                h="14px"
                w="auto"
              />
            </Link>
          </Flex>
        </Flex>

        <Flex
          gap={{ base: 3, md: '14px' }}
          flexWrap="wrap"
          alignItems="center"
          w={{ base: '100%', md: 'auto' }}
          rowGap={ 2 }
        >
          { FOOTER_LINKS.map((link) => {
            const isExternalLink = link.tone === 'link' || Boolean(link.external);
            const label = link.key ? t(link.key) : (link.text || '');
            return (
              <Link
                key={ link.href }
                href={ link.href }
                external={ isExternalLink }
                noIcon
                variant="plain"
                fontSize="13px"
                fontWeight={ 600 }
                color={ link.tone === 'link' ?
                  { _light: 'green.700', _dark: 'green.300' } :
                  'text.secondary'
                }
                _hover={ link.tone === 'link' ?
                  { textDecoration: 'underline' } :
                  { color: 'text.primary', textDecoration: 'none' }
                }
              >
                { label }
              </Link>
            );
          }) }
        </Flex>
      </Flex>
    </Box>
  );
};

export default React.memo(Footer);
