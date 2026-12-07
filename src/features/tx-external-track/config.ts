// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { TxExternalTrackConfig } from 'src/features/tx-external-track/types/client';

import { getEnvValue, parseEnvJson } from 'src/config/utils/envs';
import type { Feature } from 'src/config/utils/features';

const value = parseEnvJson<TxExternalTrackConfig>(getEnvValue('NEXT_PUBLIC_TX_EXTERNAL_TRACK_CONFIG'));

const title = 'Tx external track link';

const config: Feature<{ text: string; urlTemplate: string }> = (() => {
  if (value?.text && value?.url_template) {
    return Object.freeze({
      title,
      isEnabled: true,
      text: value.text,
      urlTemplate: value.url_template,
    });
  }

  return Object.freeze({
    title,
    isEnabled: false,
  });
})();

export default config;
