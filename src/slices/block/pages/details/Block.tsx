// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import useBlockQuery from 'src/slices/block/hooks/useBlockQuery';
import BlockScan from 'src/slices/block/pages/details/BlockScan';

import TextAd from 'src/features/ads/text/components/TextAd';
import { useMultichainContext } from 'src/features/multichain/context';

import throwOnAbsentParamError from 'src/shared/errors/throw-on-absent-param-error';
import throwOnResourceLoadError from 'src/shared/errors/throw-on-resource-load-error';
import getQueryParamString from 'src/shared/router/get-query-param-string';
import { routeParams } from 'src/shared/router/routes';
import { useRouter } from 'src/shared/router/useRouter';

const BlockPageContent = () => {
  const router = useRouter();
  const heightOrHash = getQueryParamString(router.query.height_or_hash);
  const multichainContext = useMultichainContext();

  const blockQuery = useBlockQuery({ heightOrHash });

  throwOnAbsentParamError(heightOrHash);

  if (blockQuery.isError) {
    if (!blockQuery.isDegradedData && blockQuery.error.status === 404 && !heightOrHash.startsWith('0x') && blockQuery.isFutureBlock) {
      const url = routeParams({ pathname: '/block/countdown/[height]', query: { height: heightOrHash } }, multichainContext);
      router.push(url, { shallow: true });
      return null;
    } else {
      throwOnResourceLoadError(blockQuery);
    }
  }

  return (
    <>
      <TextAd mb={ 6 }/>
      <BlockScan
        block={ blockQuery.data }
        heightOrHash={ heightOrHash }
        isLoading={ blockQuery.isPlaceholderData }
      />
    </>
  );
};

export default BlockPageContent;
