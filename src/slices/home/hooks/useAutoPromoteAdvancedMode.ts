// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import { useRouter } from 'src/shared/router/useRouter';

import { isAdvancedOnlyPath } from './advancedOnlyRoutes';
import { useExplorerModeOptional } from './useExplorerMode';

/**
 * Opening Developers (or API docs) in Simple mode switches to Advanced
 * so the Developers nav item appears and can show as active.
 */
export default function useAutoPromoteAdvancedMode() {
  const router = useRouter();
  const explorerMode = useExplorerModeOptional();
  const prevPathnameRef = React.useRef<string | null>(null);

  const isReady = explorerMode?.isReady;
  const isSimple = explorerMode?.isSimple;
  const setMode = explorerMode?.setMode;
  const pathname = router.pathname;

  React.useEffect(() => {
    if (!setMode || !isReady) {
      return;
    }

    // Only promote when navigating onto a Developers route — not when the user
    // explicitly switches to Simple while still on that route (then we leave).
    const enteredAdvancedOnly =
      isAdvancedOnlyPath(pathname) && prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!enteredAdvancedOnly || !isSimple) {
      return;
    }

    setMode('advanced');
  }, [ isReady, isSimple, pathname, setMode ]);
}
