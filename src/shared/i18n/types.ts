// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

export type Locale = 'en' | 'ar' | 'fr' | 'tr' | 'id' | 'ur' | 'zh' | 'ru';

/* cspell:disable */
export const LOCALES: Array<{ code: Locale; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
  { code: 'fr', label: 'Français' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'ur', label: 'اردو' },
  { code: 'zh', label: '中文' },
  { code: 'ru', label: 'Русский' },
];

/* cspell:enable */

export function isLocale(value: string | null | undefined): value is Locale {
  return LOCALES.some((item) => item.code === value);
}

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'tjrscan-locale';
