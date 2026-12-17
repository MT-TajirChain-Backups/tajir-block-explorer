// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex, Text } from '@chakra-ui/react';
import React from 'react';

import { isLocale, LOCALES, type Locale } from './types';

import { TOOL_PILL_H, toolPillShell } from 'src/shell/top-bar/toolPill';

import SpriteIcon from 'src/sprite/SpriteIcon';

import { MenuContent, MenuItem, MenuRoot, MenuTrigger } from 'src/toolkit/chakra/menu';
import { useDisclosure } from 'src/toolkit/hooks/useDisclosure';

import { useLocale } from './LocaleProvider';

type Props = {

  /** Icon-only trigger for tight mobile toolbars. */
  compact?: boolean;
};

const LanguageSwitcher = ({ compact }: Props) => {
  const { locale, setLocale, t } = useLocale();
  const menu = useDisclosure();
  const current = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

  const handleSelect = React.useCallback(({ value }: { value: string }) => {
    if (isLocale(value)) {
      setLocale(value as Locale);
    }
  }, [ setLocale ]);

  return (
    <MenuRoot
      open={ menu.open }
      onOpenChange={ menu.onOpenChange }
      onSelect={ handleSelect }
      positioning={{ placement: 'bottom-end', offset: { mainAxis: 6 } }}
    >
      <MenuTrigger asChild>
        <Flex
          as="button"
          { ...toolPillShell }
          gap={ compact ? 0 : 1.5 }
          px={ compact ? 0 : 2.5 }
          w={ compact ? TOOL_PILL_H : undefined }
          justifyContent="center"
          aria-label={ t('language') }
        >
          <SpriteIcon name="globe" boxSize={ 4 } color="text.secondary" flexShrink={ 0 }/>
          { !compact && (
            <>
              <Text fontSize="13px" fontWeight={ 500 } color="text.primary" whiteSpace="nowrap" lineHeight="1">
                { current.label }
              </Text>
              <SpriteIcon
                name="arrows/east-mini"
                boxSize={ 4 }
                color="text.secondary"
                flexShrink={ 0 }
                transitionDuration="faster"
                transform={ menu.open ? 'rotate(90deg)' : 'rotate(-90deg)' }
              />
            </>
          ) }
        </Flex>
      </MenuTrigger>

      <MenuContent
        minW="160px"
        p={ 1.5 }
        borderRadius="10px"
        borderWidth="1px"
        borderColor="border.divider"
        bg={{ _light: '#FFFFFF', _dark: '#131415' }}
        boxShadow="md"
        zIndex="popover"
      >
        { LOCALES.map((item) => {
          const active = item.code === locale;
          return (
            <MenuItem
              key={ item.code }
              value={ item.code }
              borderRadius="8px"
              px={ 2.5 }
              py={ 2 }
              gap={ 2 }
              fontSize="13px"
              fontWeight={ 500 }
              color={ active ? 'text.primary' : 'text.secondary' }
              bg="transparent"
              _hover={{
                bg: { _light: 'green.50', _dark: 'whiteAlpha.100' },
                color: 'text.primary',
              }}
              _highlighted={{
                bg: { _light: 'green.50', _dark: 'whiteAlpha.100' },
                color: 'text.primary',
              }}
            >
              <Text flex="1" textAlign="start">
                { item.label }
              </Text>
              { active && (
                <SpriteIcon name="check" boxSize={ 4 } color="green.500" flexShrink={ 0 }/>
              ) }
            </MenuItem>
          );
        }) }
      </MenuContent>
    </MenuRoot>
  );
};

export default React.memo(LanguageSwitcher);
