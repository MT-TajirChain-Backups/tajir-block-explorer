// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { getEnvValue } from 'src/config/utils/envs';
import type { Feature } from 'src/config/utils/features';

const title = 'Verified wallets';
const DEFAULT_SEPOLIA_RPC = 'https://ethereum-sepolia-rpc.publicnode.com';

type VerifiedWalletsPayload = {
  tokenAddress: string;
  tokenDecimals: number;
  tokenRpcUrl: string;
};

function readTokenPayload(): VerifiedWalletsPayload {
  const tokenAddress = (getEnvValue('NEXT_PUBLIC_TJR_TOKEN_ADDRESS') || '').trim();
  const rawDecimals = (getEnvValue('NEXT_PUBLIC_TJR_TOKEN_DECIMALS') || '18').trim();
  const parsedDecimals = Number(rawDecimals);
  const tokenDecimals = Number.isFinite(parsedDecimals) && parsedDecimals >= 0 ? parsedDecimals : 18;
  const tokenRpcUrl = (getEnvValue('TJR_TOKEN_RPC_URL') || DEFAULT_SEPOLIA_RPC).trim();

  return { tokenAddress, tokenDecimals, tokenRpcUrl };
}

/**
 * Mainnet: Ethereum TJR allocation wallets + supply card.
 * Testnet default: disabled (show network stats card instead).
 *
 * NEXT_PUBLIC_VERIFIED_WALLETS_ENABLED=true|false overrides the default.
 */
const config: Feature<VerifiedWalletsPayload> = (() => {
  const flag = getEnvValue('NEXT_PUBLIC_VERIFIED_WALLETS_ENABLED');
  const payload = readTokenPayload();

  if (flag === 'true') {
    return Object.freeze({
      title,
      isEnabled: true,
      ...payload,
    });
  }
  if (flag === 'false') {
    return Object.freeze({
      title,
      isEnabled: false,
    });
  }

  if (getEnvValue('NEXT_PUBLIC_IS_TESTNET') === 'true') {
    return Object.freeze({
      title,
      isEnabled: false,
    });
  }

  return Object.freeze({
    title,
    isEnabled: true,
    ...payload,
  });
})();

export default config;
