// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import config from 'src/config';

const maxWidthVerticalNavigation = config.shell.layout.maxContentWidth ? 1_920 : 10_000;
// Closer to tjrscan wrap (~1120–1200) while keeping room for dense tables
const maxWidthHorizontalNavigation = config.shell.layout.maxContentWidth ? 1_200 : 10_000;

export const CONTENT_MAX_WIDTH = config.shell.navigation.layout === 'horizontal' ? maxWidthHorizontalNavigation : maxWidthVerticalNavigation;
