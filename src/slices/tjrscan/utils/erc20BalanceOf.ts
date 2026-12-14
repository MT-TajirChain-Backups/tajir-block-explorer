// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

/** ERC-20 balanceOf(address) selector. */
const BALANCE_OF_SELECTOR = '70a08231';

export function encodeBalanceOfData(holderAddress: string): string {
  const addr = holderAddress.replace(/^0x/i, '').toLowerCase().padStart(64, '0');
  return `0x${ BALANCE_OF_SELECTOR }${ addr }`;
}

export function parseBalanceOfResult(hex: string, decimals: number): number {
  const cleaned = (hex || '0x0').replace(/^0x/i, '') || '0';
  const raw = BigInt(`0x${ cleaned }`);
  const base = BigInt(10) ** BigInt(decimals);
  const whole = raw / base;
  const frac = raw % base;
  if (frac === BigInt(0)) {
    return Number(whole);
  }
  const fracStr = frac.toString().padStart(decimals, '0').replace(/0+$/, '');
  return Number(`${ whole.toString() }.${ fracStr }`);
}

type RpcResponse = {
  result?: string;
  error?: { message?: string };
};

export async function ethCallBalanceOf(params: {
  rpcUrl: string;
  tokenAddress: string;
  holderAddress: string;
  decimals: number;
  signal?: AbortSignal;
}): Promise<number> {
  const body = {
    jsonrpc: '2.0',
    id: 1,
    method: 'eth_call',
    params: [
      {
        to: params.tokenAddress,
        data: encodeBalanceOfData(params.holderAddress),
      },
      'latest',
    ],
  };

  const res = await fetch(params.rpcUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal: params.signal,
  });

  if (!res.ok) {
    throw new Error(`RPC HTTP ${ res.status }`);
  }

  const json = await res.json() as RpcResponse;
  if (json.error?.message) {
    throw new Error(json.error.message);
  }
  if (!json.result) {
    throw new Error('Empty eth_call result');
  }

  return parseBalanceOfResult(json.result, params.decimals);
}
