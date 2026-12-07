// SPDX-License-Identifier: LicenseRef-Blockscout

import type CspDev from 'csp-dev';

import config from 'src/config';
import { getFeaturePayload } from 'src/config/utils/features';

export function l1Holders(): CspDev.DirectiveDescriptor {
  const feature = getFeaturePayload(config.features.l1Holders);
  if (!feature) {
    return {};
  }

  return {
    'connect-src': [
      feature.apiHost,
    ],
  };
}
