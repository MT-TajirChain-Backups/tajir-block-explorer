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
const TJRSCAN_ORIGIN = 'https://tjrscan.com';

const FOOTER_LINKS: Array<{ key?: MessageKey; text?: string; href: string; tone: 'nav' | 'link' }> = [
  { key: 'learn', href: `${ TJRSCAN_ORIGIN }/learn`, tone: 'nav' },
  { key: 'developers', href: `${ TJRSCAN_ORIGIN }/developers`, tone: 'nav' },
  { key: 'bugBounty', href: `${ TJRSCAN_ORIGIN }/bug-bounty`, tone: 'nav' },
  { key: 'handoff', href: `${ TJRSCAN_ORIGIN }/developer-notes`, tone: 'nav' },
  { key: 'privacy', href: PRIVACY_URL, tone: 'link' },
  { key: 'terms', href: TERMS_URL, tone: 'link' },
  { text: 'tajirchain.com', href: SITE_URL, tone: 'link' },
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
        py="28px"
        gap="18px"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        fontSize="13px"
        color="text.secondary"
        lineHeight="1.65"
      >
        <Flex alignItems="center" gap="10px" minW={ 0 }>
          <chakra.a href={ route({ pathname: '/' }) } aria-label="TJRscan" flexShrink={ 0 }>
            <Image
              src={ iconSrc }
              alt=""
              boxSize="26px"
              objectFit="contain"
              filter={{ _dark: !config.chain.icon.dark ? INVERT_FILTER : undefined }}
            />
          </chakra.a>
          <Text as="span" minW={ 0 }>
            { t('foot') }
            <chakra.small display="block" fontSize="12px" opacity={ 0.9 }>
              { t('legal') }
            </chakra.small>
          </Text>
        </Flex>

        <Flex gap="14px" flexWrap="wrap" alignItems="center">
          { FOOTER_LINKS.map((link) => {
            const isExternalLink = link.tone === 'link';
            const label = link.key ? t(link.key) : (link.text || '');
            return (
              <Link
                key={ link.href }
                href={ link.href }
                external
                noIcon
                variant="plain"
                fontSize="13px"
                fontWeight={ 600 }
                color={ isExternalLink ?
                  { _light: 'green.700', _dark: 'green.300' } :
                  'text.secondary'
                }
                _hover={ isExternalLink ?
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
