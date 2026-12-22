// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { useQueryClient } from '@tanstack/react-query';
import React, { useEffect } from 'react';

import type { schemas } from '@blockscout/api-types';
import type { SocketMessage } from 'src/api/socket/types';

import useApiQuery, { getResourceKey } from 'src/api/hooks/useApiQuery';
import useSocketChannel from 'src/api/socket/useSocketChannel';
import useSocketMessage from 'src/api/socket/useSocketMessage';

import * as metadata from 'src/shell/metadata';

import * as addressStubs from 'src/slices/address/stubs/address';
import useTokenQuery from 'src/slices/token/hooks/useTokenQuery';
import TokenScan from 'src/slices/token/pages/details/TokenScan';
import { TOKEN_COUNTERS } from 'src/slices/token/stubs';

import TextAd from 'src/features/ads/text/components/TextAd';

import config from 'src/config';
import throwOnResourceLoadError from 'src/shared/errors/throw-on-resource-load-error';
import getQueryParamString from 'src/shared/router/get-query-param-string';
import useEtherscanRedirects from 'src/shared/router/useEtherscanRedirects';
import { useRouter } from 'src/shared/router/useRouter';

export type TokenTabs = 'token_transfers' | 'holders' | 'holders_bubblemaps' | 'inventory' | 'multiplier_history';

const TokenPageContent = () => {
  const [ totalSupplySocket, setTotalSupplySocket ] = React.useState<number>();
  const router = useRouter();

  const hashString = getQueryParamString(router.query.hash);

  useEtherscanRedirects();
  const queryClient = useQueryClient();

  // Ideally, with the current API setup, we should wait until the socket connection is established before fetching the token data
  // so the client does not miss events related to total supply changes.
  // However, this would require moving the token request out of the primed list, which would reduce page-loading speed.
  // Therefore, we decided not to do this, as we expect a very small number of affected users.
  const tokenQuery = useTokenQuery(hashString);

  const addressQuery = useApiQuery('core:address', {
    pathParams: { hash: hashString },
    queryOptions: {
      enabled: Boolean(router.query.hash),
      placeholderData: addressStubs.ADDRESS_INFO,
    },
  });

  React.useEffect(() => {
    if (tokenQuery.data && totalSupplySocket) {
      queryClient.setQueryData(getResourceKey('core:token', { pathParams: { hash: hashString } }), (prevData: schemas['Token'] | undefined) => {
        if (prevData) {
          return { ...prevData, total_supply: totalSupplySocket.toString() };
        }
      });
    }
  }, [ tokenQuery.data, totalSupplySocket, hashString, queryClient ]);

  const handleTotalSupplyMessage: SocketMessage.TokenTotalSupply['handler'] = React.useCallback((payload) => {
    const prevData = queryClient.getQueryData(getResourceKey('core:token', { pathParams: { hash: hashString } }));
    if (!prevData) {
      setTotalSupplySocket(payload.total_supply);
    }
    queryClient.setQueryData(getResourceKey('core:token', { pathParams: { hash: hashString } }), (prevData: schemas['Token'] | undefined) => {
      if (prevData) {
        return { ...prevData, total_supply: payload.total_supply.toString() };
      }
    });
  }, [ queryClient, hashString ]);

  const channel = useSocketChannel({
    topic: `tokens:${ hashString?.toLowerCase() }`,
    isDisabled: !hashString,
  });
  useSocketMessage({
    channel,
    event: 'total_supply',
    handler: handleTotalSupplyMessage,
  });

  const verifiedInfoQuery = useApiQuery('contractInfo:token_verified_info', {
    pathParams: { hash: tokenQuery.data?.address_hash, instanceId: config.apis.contractInfo?.instanceId },
    queryOptions: { enabled: Boolean(tokenQuery.data) && !tokenQuery.isPlaceholderData && config.features.verifiedTokens.isEnabled },
  });

  useEffect(() => {
    // even if config.metadata.seo.enhancedDataEnabled is enabled, we don't fetch contract info for the project description
    // so we need to update the metadata anyway.
    if (tokenQuery.data && !tokenQuery.isPlaceholderData && !verifiedInfoQuery.isPlaceholderData) {
      const apiData = {
        ...tokenQuery.data,
        symbol_or_name: tokenQuery.data.symbol ?? tokenQuery.data.name ?? '',
        description: verifiedInfoQuery.data?.projectDescription,
        projectName: verifiedInfoQuery.data?.projectName,
      };
      metadata.update({ pathname: '/token/[hash]', query: { hash: tokenQuery.data.address_hash } }, apiData);
    }
  }, [ tokenQuery.data, tokenQuery.isPlaceholderData, verifiedInfoQuery.isPlaceholderData, verifiedInfoQuery.data ]);

  const tokenCountersQuery = useApiQuery('core:token_counters', {
    pathParams: { hash: hashString },
    queryOptions: { enabled: Boolean(hashString), placeholderData: TOKEN_COUNTERS },
  });

  throwOnResourceLoadError(tokenQuery);

  const isMainDataLoading = tokenQuery.isPlaceholderData;

  const transfersCount = !tokenCountersQuery.isPlaceholderData && tokenCountersQuery.data?.transfers_count ?
    Number(tokenCountersQuery.data.transfers_count) :
    undefined;
  const holdersCount = !tokenCountersQuery.isPlaceholderData && tokenCountersQuery.data?.token_holders_count ?
    Number(tokenCountersQuery.data.token_holders_count) :
    undefined;

  return (
    <>
      <TextAd mb={ 6 }/>

      <TokenScan
        token={ tokenQuery.data }
        holders={ holdersCount ?? tokenQuery.data?.holders_count }
        transfers={ transfersCount }
        verified={ Boolean(addressQuery.data?.is_verified) }
        isLoading={ isMainDataLoading }
      />
    </>
  );
};

export default TokenPageContent;
