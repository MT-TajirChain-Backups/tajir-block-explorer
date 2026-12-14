// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

/** Shared chrome for top-bar tool pills (wallet, mode, language). */
export const TOOL_PILL_H = '32px';

export const toolPillShell = {
  h: TOOL_PILL_H,
  minH: TOOL_PILL_H,
  borderWidth: '1px',
  borderColor: {
    _light: 'rgba(14, 30, 25, 0.12)',
    _dark: 'rgba(255, 255, 255, 0.18)',
  },
  borderRadius: '8px',
  bg: { _light: '#FFFFFF', _dark: '#131415' },
  fontSize: '13px',
  fontWeight: 500,
  flexShrink: 0,
  alignItems: 'center',
  cursor: 'pointer',
} as const;
