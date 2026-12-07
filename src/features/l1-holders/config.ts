// SPDX-License-Identifier: LicenseRef-Blockscout

import type { AlternativeExplorer } from 'src/features/alternative-explorers/types/client';
import type { L1HolderTokenConfig } from 'src/features/l1-holders/types/client';

import { getEnvValue, parseEnvJson } from 'src/config/utils/envs';
import type { Feature } from 'src/config/utils/features';

const title = 'L1 holders';

const DEFAULT_EXTERNAL_EXPLORERS: Array<AlternativeExplorer> = [
  {
    title: 'Etherscan',
    baseUrl: 'https://etherscan.io/',
    logo: 'https://raw.githubusercontent.com/blockscout/frontend-configs/main/configs/explorer-logos/etherscan.png',
    paths: {
      token: '/token',
      address: '/address',
      tx: '/tx',
    },
  },
];

const config: Feature<{
  apiHost: string;
  explorerBaseUrl: string;
  tokens: Array<L1HolderTokenConfig>;
  externalExplorers: Array<AlternativeExplorer>;
}> = (() => {
  const isEnabled = getEnvValue('NEXT_PUBLIC_L1_HOLDERS_ENABLED') === 'true';
  const apiHost = (getEnvValue('NEXT_PUBLIC_L1_BLOCKSCOUT_API_HOST') || '').replace(/\/$/, '');
  const tokens = parseEnvJson<Array<L1HolderTokenConfig>>(getEnvValue('NEXT_PUBLIC_L1_HOLDERS_TOKENS')) || [];
  const externalExplorers = parseEnvJson<Array<AlternativeExplorer>>(getEnvValue('NEXT_PUBLIC_L1_HOLDERS_EXTERNAL_EXPLORERS')) ||
    DEFAULT_EXTERNAL_EXPLORERS;

  if (isEnabled && apiHost && tokens.length > 0) {
    return Object.freeze({
      title,
      isEnabled: true,
      apiHost,
      explorerBaseUrl: apiHost,
      tokens: tokens.map((token) => ({
        ...token,
        address: token.address.toLowerCase(),
      })),
      externalExplorers,
    });
  }

  return Object.freeze({
    title,
    isEnabled: false,
  });
})();

export default config;
