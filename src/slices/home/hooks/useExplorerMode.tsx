// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

export type ExplorerMode = 'simple' | 'advanced';

const STORAGE_KEY = 'tjrscan-explorer-mode';

function readMode(): ExplorerMode {
  if (typeof window === 'undefined') {
    return 'simple';
  }
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'advanced' ? 'advanced' : 'simple';
  } catch {
    return 'simple';
  }
}

type ExplorerModeContextValue = {
  mode: ExplorerMode;
  setMode: (mode: ExplorerMode) => void;
  isAdvanced: boolean;
  isSimple: boolean;

  /** False until localStorage mode has been read on the client. */
  isReady: boolean;
};

const ExplorerModeContext = React.createContext<ExplorerModeContextValue | null>(null);

export function ExplorerModeProvider({ children }: { children: React.ReactNode }) {
  const [ mode, setModeState ] = React.useState<ExplorerMode>('simple');
  const [ isReady, setIsReady ] = React.useState(false);

  React.useEffect(() => {
    setModeState(readMode());
    setIsReady(true);
  }, []);

  const setMode = React.useCallback((next: ExplorerMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }, []);

  const value = React.useMemo(() => ({
    mode,
    setMode,
    isAdvanced: mode === 'advanced',
    isSimple: mode === 'simple',
    isReady,
  }), [ mode, setMode, isReady ]);

  return (
    <ExplorerModeContext.Provider value={ value }>
      { children }
    </ExplorerModeContext.Provider>
  );
}

export function useExplorerModeOptional() {
  return React.useContext(ExplorerModeContext);
}

export default function useExplorerMode() {
  const ctx = React.useContext(ExplorerModeContext);
  if (!ctx) {
    throw new Error('useExplorerMode must be used within ExplorerModeProvider');
  }
  return ctx;
}
