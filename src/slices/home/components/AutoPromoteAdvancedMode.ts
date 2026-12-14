// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import useAutoPromoteAdvancedMode from 'src/slices/home/hooks/useAutoPromoteAdvancedMode';

const AutoPromoteAdvancedMode = () => {
  useAutoPromoteAdvancedMode();
  return null;
};

export default React.memo(AutoPromoteAdvancedMode);
