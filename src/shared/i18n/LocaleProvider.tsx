// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import { DEFAULT_LOCALE, isLocale, LOCALE_STORAGE_KEY, type Locale } from './types';

import { isRtl, translate, type MessageKey } from './dictionaries';

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
};

const LocaleContext = React.createContext<LocaleContextValue | null>(null);

function readLocale(): Locale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE;
  }
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) {
      return stored;
    }
  } catch {}
  return DEFAULT_LOCALE;
}

function applyDocumentLocale(locale: Locale) {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.lang = locale;
  document.documentElement.dir = isRtl(locale) ? 'rtl' : 'ltr';
}

function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [ locale, setLocaleState ] = React.useState<Locale>(DEFAULT_LOCALE);

  React.useEffect(() => {
    const next = readLocale();
    setLocaleState(next);
    applyDocumentLocale(next);
  }, []);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    applyDocumentLocale(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {}
  }, []);

  const t = React.useCallback((key: MessageKey, vars?: Record<string, string | number>) => {
    return translate(locale, key, vars);
  }, [ locale ]);

  const value = React.useMemo(() => ({
    locale,
    setLocale,
    t,
    dir: (isRtl(locale) ? 'rtl' : 'ltr') as 'ltr' | 'rtl',
    isRtl: isRtl(locale),
  }), [ locale, setLocale, t ]);

  return (
    <LocaleContext.Provider value={ value }>
      { children }
    </LocaleContext.Provider>
  );
}

export function useLocaleOptional() {
  return React.useContext(LocaleContext);
}

export function useLocale() {
  const ctx = React.useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return ctx;
}

export default LocaleProvider;
