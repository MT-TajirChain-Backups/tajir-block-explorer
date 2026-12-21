// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex } from '@chakra-ui/react';
import React from 'react';

import type { MetadataTag as TMetadataTag } from 'src/features/address-metadata/components/tag/types';

import PageTitle from 'src/shell/page/title/PageTitle';

import { AddressHighlightProvider } from 'src/slices/address/contexts/address-highlight';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import useTxQuery from 'src/slices/tx/hooks/useTxQuery';

import AppActionButton from 'src/features/address-metadata/components/AppActionButton';
import MetadataTags from 'src/features/address-metadata/components/tag/MetadataTags';
import useAppActionData from 'src/features/address-metadata/hooks/useAppActionData';
import { getVisibleProtocolTags } from 'src/features/address-metadata/utils/get-visible-protocol-tags';
import TextAd from 'src/features/ads/text/components/TextAd';

import config from 'src/config';
import isCustomAppError from 'src/shared/errors/is-custom-app-error';
import throwOnResourceLoadError from 'src/shared/errors/throw-on-resource-load-error';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import getQueryParamString from 'src/shared/router/get-query-param-string';
import { getTxBackHref, getTxBackLabelKey } from 'src/shared/router/last-list-path';
import { route } from 'src/shared/router/routes';
import useEtherscanRedirects from 'src/shared/router/useEtherscanRedirects';
import { useRouter } from 'src/shared/router/useRouter';

import { Link } from 'src/toolkit/chakra/link';

import TxReceiptSummary from './TxReceiptSummary';
import TxSubHeading from './TxSubHeading';

const rollupFeature = config.features.rollup;

const TransactionPageContent = () => {
  const router = useRouter();
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();

  const hash = getQueryParamString(router.query.hash);

  useEtherscanRedirects();

  const [ backHref, setBackHref ] = React.useState(route({ pathname: '/txs' }));
  const [ backLabelKey, setBackLabelKey ] = React.useState(getTxBackLabelKey(route({ pathname: '/txs' })));

  React.useEffect(() => {
    const href = getTxBackHref();
    setBackHref(href);
    setBackLabelKey(getTxBackLabelKey(href));
  }, []);

  const txQuery = useTxQuery();

  const { data, isError, error } = txQuery;

  const appActionData = useAppActionData(txQuery.data?.to?.hash, !txQuery.isPlaceholderData);

  const txTags: Array<TMetadataTag> = data?.transaction_tag ?
    [ { slug: data.transaction_tag, name: data.transaction_tag, tagType: 'private_tag' as const, ordinal: 1 } ] : [];

  if (rollupFeature.isEnabled && rollupFeature.interopEnabled && data?.op_interop_messages && data.op_interop_messages.length > 0) {
    if (data.op_interop_messages.some(message => message.init_chain !== undefined)) {
      txTags.push({ slug: 'relay_tx', name: 'Relay tx', tagType: 'custom' as const, ordinal: 0 });
    }
    if (data.op_interop_messages.some(message => message.relay_chain !== undefined)) {
      txTags.push({ slug: 'init_tx', name: 'Source tx', tagType: 'custom' as const, ordinal: 0 });
    }
  }

  if (data?.transaction_types?.includes('sponsored_transaction')) {
    txTags.push({ slug: 'sponsored', name: 'Sponsored', tagType: 'custom' as const, ordinal: 0 });
  }

  txTags.push(...getVisibleProtocolTags(data?.to?.metadata?.tags));

  const isTabsLoading = txQuery.isPlaceholderData && !txQuery.errorUpdateCount;

  const contentAfter = (
    <Flex alignItems="center" justifyContent="space-between" flexGrow={ 1 } flexWrap="wrap" gap={ 3 }>
      <MetadataTags
        isLoading={ isTabsLoading }
        tags={ txTags }
      />
      { appActionData && (
        <AppActionButton data={ appActionData } addressHash={ txQuery.data?.to?.hash } txHash={ hash } source="Txn"/>
      ) }
    </Flex>
  );

  const titleSecondRow = <TxSubHeading hash={ hash } hasTag={ Boolean(data?.transaction_tag) } txQuery={ txQuery }/>;

  if (isError && isCustomAppError(error)) {
    throwOnResourceLoadError({ resource: 'core:tx', error, isError: true });
  }

  return (
    <AddressHighlightProvider>
      <TextAd mb={ 6 }/>
      <Link href={ backHref } fontSize="sm" fontWeight={ 600 } mb={ 3 } display="inline-flex">
        ← { t(backLabelKey) }
      </Link>
      <PageTitle
        title={ t('receipt') }
        contentAfter={ contentAfter }
        secondRow={ titleSecondRow }
      />
      <TxReceiptSummary data={ data } isLoading={ isTabsLoading } isAdvanced={ isAdvanced }/>
    </AddressHighlightProvider>
  );
};

export default TransactionPageContent;
