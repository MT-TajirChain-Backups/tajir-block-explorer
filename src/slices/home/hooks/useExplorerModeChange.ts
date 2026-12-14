// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import { isAdvancedOnlyPath } from 'src/slices/home/hooks/advancedOnlyRoutes';
import type { ExplorerMode } from 'src/slices/home/hooks/useExplorerMode';
import { useExplorerModeOptional } from 'src/slices/home/hooks/useExplorerMode';

import { useRouter } from 'src/shared/router/useRouter';

/** Shared Simple/Advanced handler (incl. leave Developers → home). */
export default function useExplorerModeChange() {
  const explorerMode = useExplorerModeOptional();
  const router = useRouter();

  return React.useCallback((next: ExplorerMode) => {
    if (!explorerMode) {
      return;
    }

    if (next === 'simple' && isAdvancedOnlyPath(router.pathname)) {
      router.push({ pathname: '/' }).then(() => {
        explorerMode.setMode('simple');
      });
      return;
    }

    explorerMode.setMode(next);
  }, [ explorerMode, router ]);
}
