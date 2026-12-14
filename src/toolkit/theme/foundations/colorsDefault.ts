// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// Config-free theme defaults: the runtime theme composes them with the app config in ./colors.ts,
// the design-readout color map reads them as they are (tools/design-readout/).

// Tajir Brand Kit v1.0 — https://www.tajirchain.com/Brand-kit.pdf
// Deep Black #070809 · Card Black #131415 · Yellow #F3CD52 · Green #41BDA1 · Dark Green #102721 · White #FFFFFF
export const DEFAULT_THEME_COLORS = {
  bg: {
    primary: {
      // Soft ambient page surface (tjrscan-inspired); cards stay white/Card Black
      _light: { value: '#F6F7F5' },
      _dark: { value: '#070809' }, // Deep Black
    },
  },
  text: {
    primary: {
      _light: { value: '{colors.blackAlpha.800}' },
      _dark: { value: '#FFFFFF' },
    },
    secondary: {
      _light: { value: '#4B4B4B' },
      _dark: { value: '#99A1AF' },
    },
  },
  // Role map matches local `frontend` (green CTAs / hover / nav; yellow icons; gray links).
  // Hex values stay Brand Kit (green #41BDA1, yellow #F3CD52, Deep/Card Black).
  hover: {
    _light: { value: '{colors.green.500}' },
    _dark: { value: '{colors.green.500}' },
  },
  selected: {
    control: {
      text: {
        _light: { value: '{colors.blackAlpha.800}' },
        _dark: { value: '{colors.gray.50}' },
      },
      bg: {
        _light: { value: '{colors.blackAlpha.50}' },
        _dark: { value: '{colors.whiteAlpha.50}' },
      },
    },
    option: {
      bg: {
        _light: { value: '{colors.green.500}' },
        _dark: { value: '{colors.green.500}' },
      },
    },
  },
  icon: {
    primary: {
      _light: { value: '{colors.yellow.500}' },
      _dark: { value: '{colors.yellow.500}' },
    },
    secondary: {
      _light: { value: '{colors.gray.400}' },
      _dark: { value: '{colors.gray.500}' },
    },
  },
  button: {
    primary: {
      _light: { value: '{colors.green.500}' },
      _dark: { value: '{colors.green.500}' },
      text: {
        _light: { value: '{colors.white}' },
        _dark: { value: '{colors.white}' },
      },
    },
  },
  link: {
    primary: {
      _light: { value: '{colors.gray.600}' },
      _dark: { value: '{colors.gray.300}' },
    },
  },
  graph: {
    line: {
      _light: { value: '{colors.green.500}' },
      _dark: { value: '{colors.green.500}' },
    },
    gradient: {
      start: {
        _light: { value: 'rgba(65, 189, 161, 0.3)' },
        _dark: { value: 'rgba(65, 189, 161, 0.3)' },
      },
      stop: {
        _light: { value: 'rgba(65, 189, 161, 0)' },
        _dark: { value: 'rgba(65, 189, 161, 0)' },
      },
    },
  },
  navigation: {
    bg: {
      selected: {
        _light: { value: 'rgba(65, 189, 161, 0.12)' },
        _dark: { value: 'rgba(44, 187, 155, 0.13)' },
      },
    },
    text: {
      selected: {
        _light: { value: '{colors.green.600}' },
        _dark: { value: '{colors.green.300}' },
      },
    },
  },
  stats: {
    bg: {
      // Hex — `{colors.white}` / `{colors.gray.50}` links break in this map (same as bg.primary)
      _light: { value: '#FFFFFF' }, // card white — stats / chart widgets
      _dark: { value: '#131415' }, // Card Black
    },
  },
  topbar: {
    bg: {
      _light: { value: '#FFFFFF' },
      _dark: { value: '#131415' }, // Card Black
    },
  },
  tabs: {
    text: {
      primary: {
        _light: { value: '{colors.green.500}' },
        _dark: { value: '{colors.green.300}' },
      },
    },
  },
};

export const PALETTE_COLORS = {
  // BASE COLORS
  // Tajir Green #41BDA1 (+ Dark Green #102721 at 900)
  green: {
    '50': { value: '#E8F8F4' },
    '100': { value: '#D1F1E9' },
    '200': { value: '#A3E3D3' },
    '300': { value: '#75D5BD' },
    '400': { value: '#5BC9AF' },
    '500': { value: '#41BDA1' },
    '600': { value: '#349781' },
    '700': { value: '#287161' },
    '800': { value: '#1C4B40' },
    '900': { value: '#102721' }, // Dark Green
  },
  blue: {
    '50': { value: '#EBF8FF' },
    '100': { value: '#BEE3F8' },
    '200': { value: '#90CDF4' },
    '300': { value: '#63B3ED' },
    '400': { value: '#4299E1' },
    '500': { value: '#3182CE' },
    '600': { value: '#2B6CB0' },
    '700': { value: '#2C5282' },
    '800': { value: '#2A4365' },
    '900': { value: '#1A365D' },
  },
  red: {
    '50': { value: '#FFF5F5' },
    '100': { value: '#FED7D7' },
    '200': { value: '#FEB2B2' },
    '300': { value: '#FC8181' },
    '400': { value: '#F56565' },
    '500': { value: '#E53E3E' },
    '600': { value: '#C53030' },
    '700': { value: '#9B2C2C' },
    '800': { value: '#822727' },
    '900': { value: '#63171B' },
  },
  orange: {
    '50': { value: '#FFFAF0' },
    '100': { value: '#FEEBCB' },
    '200': { value: '#FBD38D' },
    '300': { value: '#F6AD55' },
    '400': { value: '#ED8936' },
    '500': { value: '#DD6B20' },
    '600': { value: '#C05621' },
    '700': { value: '#9C4221' },
    '800': { value: '#7B341E' },
    '900': { value: '#652B19' },
  },
  // Tajir Yellow #F3CD52
  yellow: {
    '50': { value: '#FFF9E8' },
    '100': { value: '#FFF3D1' },
    '200': { value: '#FFE7A3' },
    '300': { value: '#FFDB75' },
    '400': { value: '#F8D463' },
    '500': { value: '#F3CD52' },
    '600': { value: '#D4B041' },
    '700': { value: '#A88A2E' },
    '800': { value: '#7C6522' },
    '900': { value: '#504016' },
  },
  gray: {
    '50': { value: '#F7FAFC' },
    '100': { value: '#EDF2F7' },
    '200': { value: '#E2E8F0' },
    '300': { value: '#CBD5E0' },
    '400': { value: '#A0AEC0' },
    '500': { value: '#718096' },
    '600': { value: '#4A5568' },
    '700': { value: '#3F3F46' },
    '800': { value: '#131415' }, // Card Black — cards / topbar / stats
    // Elevated panels (popovers/menus) — must stay lighter than page Deep Black #070809
    '900': { value: '#1A1B1C' },
  },
  teal: {
    '50': { value: '#E6FFFA' },
    '100': { value: '#B2F5EA' },
    '200': { value: '#81E6D9' },
    '300': { value: '#4FD1C5' },
    '400': { value: '#38B2AC' },
    '500': { value: '#319795' },
    '600': { value: '#2C7A7B' },
    '700': { value: '#285E61' },
    '800': { value: '#234E52' },
    '900': { value: '#1D4044' },
  },
  cyan: {
    '50': { value: '#EDFDFD' },
    '100': { value: '#C4F1F9' },
    '200': { value: '#9DECF9' },
    '300': { value: '#76E4F7' },
    '400': { value: '#0BC5EA' },
    '500': { value: '#00B5D8' },
    '600': { value: '#00A3C4' },
    '700': { value: '#0987A0' },
    '800': { value: '#086F83' },
    '900': { value: '#065666' },
  },
  purple: {
    '50': { value: '#FAF5FF' },
    '100': { value: '#E9D8FD' },
    '200': { value: '#D6BCFA' },
    '300': { value: '#B794F4' },
    '400': { value: '#9F7AEA' },
    '500': { value: '#805AD5' },
    '600': { value: '#6B46C1' },
    '700': { value: '#553C9A' },
    '800': { value: '#44337A' },
    '900': { value: '#322659' },
  },
  pink: {
    '50': { value: '#FFF5F7' },
    '100': { value: '#FED7E2' },
    '200': { value: '#FBB6CE' },
    '300': { value: '#F687B3' },
    '400': { value: '#ED64A6' },
    '500': { value: '#D53F8C' },
    '600': { value: '#B83280' },
    '700': { value: '#97266D' },
    '800': { value: '#702459' },
    '900': { value: '#521B41' },
  },
  black: { value: '#070809' }, // Deep Black
  white: { value: '#FFFFFF' },
  whiteAlpha: {
    '50': { value: 'RGBA(255, 255, 255, 0.04)' },
    '100': { value: 'RGBA(255, 255, 255, 0.06)' },
    '200': { value: 'RGBA(255, 255, 255, 0.08)' },
    '300': { value: 'RGBA(255, 255, 255, 0.16)' },
    '400': { value: 'RGBA(255, 255, 255, 0.24)' },
    '500': { value: 'RGBA(255, 255, 255, 0.36)' },
    '600': { value: 'RGBA(255, 255, 255, 0.48)' },
    '700': { value: 'RGBA(255, 255, 255, 0.64)' },
    '800': { value: 'RGBA(255, 255, 255, 0.80)' },
    '900': { value: 'RGBA(255, 255, 255, 0.92)' },
  },
  // alphas keyed off Deep Black #070809
  blackAlpha: {
    '50': { value: 'RGBA(7, 8, 9, 0.04)' },
    '100': { value: 'RGBA(7, 8, 9, 0.06)' },
    '200': { value: 'RGBA(7, 8, 9, 0.08)' },
    '300': { value: 'RGBA(7, 8, 9, 0.16)' },
    '400': { value: 'RGBA(7, 8, 9, 0.24)' },
    '500': { value: 'RGBA(7, 8, 9, 0.36)' },
    '600': { value: 'RGBA(7, 8, 9, 0.48)' },
    '700': { value: 'RGBA(7, 8, 9, 0.64)' },
    '800': { value: 'RGBA(7, 8, 9, 0.80)' },
    '900': { value: 'RGBA(7, 8, 9, 0.92)' },
  },

  // BRAND COLORS
  github: { value: '#171923' },
  telegram: { value: '#2775CA' },
  linkedin: { value: '#1564BA' },
  discord: { value: '#9747FF' },
  slack: { value: '#1BA27A' },
  twitter: { value: '#000000' },
  opensea: { value: '#2081E2' },
  facebook: { value: '#4460A0' },
  medium: { value: '#231F20' },
  reddit: { value: '#FF4500' },
  celo: { value: '#FCFF52' },
  clusters: { value: '#DE6061' },
};
