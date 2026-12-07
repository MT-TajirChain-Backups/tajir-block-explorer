// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import config from 'src/config';

export default function getChainExplorerTitle() {
  const name = config.app.nameLatest || config.chain.name;
  return name + (config.chain.shortName ? ` (${ config.chain.shortName })` : '') + ' Explorer';
}
