// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex, Text } from '@chakra-ui/react';
import React from 'react';

import { isLocale, LOCALES } from './types';

import { TOOL_PILL_H, toolPillShell } from 'src/shell/top-bar/toolPill';

import SpriteIcon from 'src/sprite/SpriteIcon';

import { useLocale } from './LocaleProvider';

type Props = {

  /** Icon-only trigger for tight mobile toolbars. */
  compact?: boolean;
};

const LanguageSwitcher = ({ compact }: Props) => {
  const { locale, setLocale, t } = useLocale();
  const current = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

  const onChange = React.useCallback((event: React.ChangeEvent<HTMLSelectElement>) => {
    const next = event.target.value;
    if (isLocale(next)) {
      setLocale(next);
    }
  }, [ setLocale ]);

  return (
    <Flex
      as="label"
      { ...toolPillShell }
      position="relative"
      gap={ compact ? 0 : 1.5 }
      px={ compact ? 0 : 2.5 }
      w={ compact ? TOOL_PILL_H : undefined }
      justifyContent="center"
      cursor="pointer"
    >
      <SpriteIcon name="globe" boxSize={ 4 } color="text.secondary" flexShrink={ 0 }/>
      { !compact && (
        <Text fontSize="13px" fontWeight={ 500 } color="text.primary" whiteSpace="nowrap" lineHeight="1">
          { current.label }
        </Text>
      ) }
      { !compact && (
        <SpriteIcon
          name="arrows/east-mini"
          boxSize={ 4 }
          color="text.secondary"
          flexShrink={ 0 }
          transform="rotate(-90deg)"
        />
      ) }
      <select
        value={ locale }
        onChange={ onChange }
        aria-label={ t('language') }
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0,
          cursor: 'pointer',
        }}
      >
        { LOCALES.map((item) => (
          <option key={ item.code } value={ item.code }>
            { item.label }
          </option>
        )) }
      </select>
    </Flex>
  );
};

export default React.memo(LanguageSwitcher);
