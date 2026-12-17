// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import config from 'src/config';

/** Testnet explorer must open the testnet bridge, not mainnet. */
export const BRIDGE_URL = config.chain.isTestnet ?
  'https://bridge.testnet.tajirchain.com' :
  'https://bridge.tajirchain.com/';
