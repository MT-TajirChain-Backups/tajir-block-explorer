// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import * as analytics from 'src/shared/analytics';

import { toaster } from 'src/toolkit/chakra/toaster';

import getFriendlyWalletError from '../utils/get-friendly-wallet-error';
import useAddChain from './useAddChain';
import useProvider from './useProvider';
import useSwitchChain from './useSwitchChain';

interface Props {
  source: 'Footer' | 'Top bar' | 'Chain widget' | 'Home';
  onSuccess?: () => void;
}

export default function useAddChainClick({ source, onSuccess }: Props) {
  const { data: { wallet, provider } = {} } = useProvider();
  const addChain = useAddChain();
  const switchChain = useSwitchChain();

  return React.useCallback(async() => {
    if (!wallet || !provider) {
      return;
    }

    try {
      await addChain();
      await switchChain();

      toaster.success({
        title: 'Network added',
        description: 'Tajir Chain is now added in your wallet.',
      });

      analytics.logEvent(analytics.EventTypes.ADD_TO_WALLET, {
        Target: 'network',
        Wallet: wallet,
        Source: source,
      });

      onSuccess?.();
    } catch (error) {
      const friendly = getFriendlyWalletError(error);
      toaster.error({
        title: friendly.title,
        description: friendly.description,
      });
    }
  }, [ addChain, provider, wallet, switchChain, source, onSuccess ]);
}
