// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

type FriendlyWalletError = {
  title: string;
  description: string;
};

function getRawMessage(error: unknown): string {
  if (!error) {
    return '';
  }
  if (typeof error === 'string') {
    return error;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  if (typeof error === 'object' && error !== null) {
    const maybe = error as { message?: string; shortMessage?: string; details?: string };
    return maybe.shortMessage || maybe.message || maybe.details || '';
  }
  return String(error);
}

/** Turn MetaMask / wallet RPC noise into short human copy. */
export default function getFriendlyWalletError(error: unknown): FriendlyWalletError {
  const raw = getRawMessage(error);
  const lower = raw.toLowerCase();

  if (
    lower.includes('already pending') ||
    (lower.includes('request of type') && lower.includes('pending'))
  ) {
    return {
      title: 'Check your wallet',
      description: 'A request is already open in your wallet. Open your wallet, finish or close that request, then try again.',
    };
  }

  if (
    lower.includes('user rejected') ||
    lower.includes('user denied') ||
    lower.includes('rejected the request') ||
    lower.includes('4001')
  ) {
    return {
      title: 'Request cancelled',
      description: 'You closed or rejected the request in your wallet. You can try again whenever you are ready.',
    };
  }

  if (lower.includes('wallet or provider not found') || lower.includes('no ethereum provider')) {
    return {
      title: 'Wallet not found',
      description: 'We could not find a wallet in this browser. Open this page inside your wallet browser, or install a wallet extension first.',
    };
  }

  if (lower.includes('missing required chain config')) {
    return {
      title: 'Network unavailable',
      description: 'This network cannot be added right now. Please try again later.',
    };
  }

  return {
    title: 'Could not finish',
    description: raw || 'Something went wrong while talking to your wallet. Please try again.',
  };
}
