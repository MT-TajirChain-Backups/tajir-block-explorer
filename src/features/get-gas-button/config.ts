// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { GasRefuelProviderConfig } from 'src/features/get-gas-button/types/client';

import chain from 'src/slices/chain/config';

import marketplace from 'src/features/marketplace/config';

import { getEnvValue, parseEnvJson } from 'src/config/utils/envs';
import type { Feature } from 'src/config/utils/features';

const value = parseEnvJson<GasRefuelProviderConfig | GasRefuelProviderConfig[]>(getEnvValue('NEXT_PUBLIC_GAS_REFUEL_PROVIDER_CONFIG'));

const title = 'Get gas button';

const config: Feature<{
  items: Array<{
    name: string;
    logoUrl?: string;
    url: string;
    dappId?: string;
  }>;
}> = (() => {
  if (value) {
    const itemsArray = Array.isArray(value) ? value : [ value ];

    return Object.freeze({
      title,
      isEnabled: true,
      items: itemsArray.map((item) => ({
        name: item.name,
        logoUrl: item.logo,
        url: item.url_template.replace('{chainId}', chain.id || ''),
        dappId: marketplace.isEnabled ? item.dapp_id : undefined,
      })),
    });
  }

  return Object.freeze({
    title,
    isEnabled: false,
    items: [],
  });
})();

export default config;
