// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex, chakra } from '@chakra-ui/react';
import React from 'react';

import { toolPillShell } from 'src/shell/top-bar/toolPill';

import type { ExplorerMode } from 'src/slices/home/hooks/useExplorerMode';

import { useLocale } from 'src/shared/i18n/LocaleProvider';

import { Tooltip } from 'src/toolkit/chakra/tooltip';

type Props = {
  mode: ExplorerMode;
  onChange: (mode: ExplorerMode) => void;
};

const ModeSegment = ({ mode, onChange }: Props) => {
  const { t } = useLocale();
  const selectSimple = React.useCallback(() => onChange('simple'), [ onChange ]);
  const selectAdvanced = React.useCallback(() => onChange('advanced'), [ onChange ]);

  const options = [
    { value: 'simple' as const, label: t('simple'), onSelect: selectSimple },
    { value: 'advanced' as const, label: t('adv'), onSelect: selectAdvanced },
  ];

  return (
    <Flex alignItems="center" gap={ 1.5 } flexShrink={ 0 }>
      <Flex
        display="inline-flex"
        { ...toolPillShell }
        p="2px"
        gap={ 0 }
        role="group"
      >
        { options.map(({ value, label, onSelect }) => {
          const active = mode === value;
          return (
            <chakra.button
              key={ value }
              type="button"
              onClick={ onSelect }
              aria-pressed={ active }
              h="100%"
              px={{ base: 2, sm: 2.5 }}
              borderRadius="6px"
              fontSize={{ base: '12px', sm: '13px' }}
              fontWeight={ 500 }
              lineHeight="1"
              color={ active ? 'black' : 'text.secondary' }
              bg={ active ? '#F3CD52' : 'transparent' }
              _hover={{ color: active ? 'black' : 'text.primary' }}
              whiteSpace="nowrap"
            >
              { label }
            </chakra.button>
          );
        }) }
      </Flex>

      <Tooltip
        content={ t('modeTip') }
        variant="popover"
        showArrow={ false }
        openDelay={ 120 }
        closeDelay={ 80 }
        disableOnMobile
        positioning={{
          placement: 'bottom',
          offset: { mainAxis: 12, crossAxis: 0 },
        }}
        contentProps={{
          maxW: '260px',
          fontSize: '13px',
          lineHeight: '1.5',
          textAlign: 'center',
          px: 3,
          py: 2,
          borderRadius: '8px',
          zIndex: 'tooltip',
          boxShadow: 'md',
        }}
      >
        <chakra.button
          type="button"
          aria-label={ t('info') }
          display={{ base: 'none', sm: 'inline-grid' }}
          placeItems="center"
          boxSize="20px"
          borderRadius="full"
          borderWidth="1px"
          borderColor={{
            _light: 'rgba(14, 30, 25, 0.12)',
            _dark: 'rgba(255, 255, 255, 0.18)',
          }}
          bg={{ _light: '#FFFFFF', _dark: '#131415' }}
          color="text.secondary"
          fontFamily="heading"
          fontSize="11px"
          fontWeight={ 600 }
          lineHeight="1"
          letterSpacing="0.02em"
          flexShrink={ 0 }
          transitionProperty="color, border-color, background-color"
          transitionDuration="fast"
          _hover={{
            color: 'text.primary',
            borderColor: { _light: 'rgba(14, 30, 25, 0.28)', _dark: 'rgba(255, 255, 255, 0.32)' },
          }}
          _focusVisible={{
            outline: '2px solid',
            outlineColor: 'colorPalette.focusRing',
            outlineOffset: '2px',
          }}
        >
          i
        </chakra.button>
      </Tooltip>
    </Flex>
  );
};

export default React.memo(ModeSegment);
