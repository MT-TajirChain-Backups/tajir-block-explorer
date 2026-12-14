// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex } from '@chakra-ui/react';
import React from 'react';

import { useLocale } from 'src/shared/i18n/LocaleProvider';
import * as cookies from 'src/shared/storage/cookies';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { useColorMode } from 'src/toolkit/chakra/color-mode';

import { TOOL_PILL_H, toolPillShell } from './toolPill';

/**
 * tjrscan-style light/dark pill — single sun/moon toggle, no settings popover.
 */
const ThemeToggle = () => {
  const { colorMode, setColorMode } = useColorMode();
  const { t } = useLocale();
  const isDark = colorMode === 'dark';

  const handleToggle = React.useCallback(() => {
    const next = isDark ? 'light' : 'dark';
    setColorMode(next);
    cookies.set(cookies.NAMES.COLOR_MODE, next);
    cookies.set(cookies.NAMES.COLOR_THEME, next);
    try {
      window.localStorage.setItem(cookies.NAMES.COLOR_MODE, next);
    } catch {}
  }, [ isDark, setColorMode ]);

  return (
    <Flex
      as="button"
      { ...toolPillShell }
      justifyContent="center"
      w={ TOOL_PILL_H }
      px={ 0 }
      aria-label={ t('theme') }
      title={ t('theme') }
      onClick={ handleToggle }
    >
      <SpriteIcon
        name={ isDark ? 'moon' : 'sun' }
        boxSize={ 4 }
        color="text.secondary"
      />
    </Flex>
  );
};

export default React.memo(ThemeToggle);
