// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import useApiQuery from 'src/api/hooks/useApiQuery';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import AddressQrCode from 'src/slices/address/pages/details/info/AddressQrCode';
import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import { TX_HASH, TX_ITEM } from 'src/slices/tx/stubs/tx';

import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { generateListStub } from 'src/shared/pagination/utils';
import { useRouter } from 'src/shared/router/useRouter';
import NativeCoinValue from 'src/shared/values/entity/NativeCoinValue';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { useClipboard } from 'src/toolkit/hooks/useClipboard';

type Props = {
  hash: string;
  address: schemas['AddressResponse'] | undefined;
  txCount?: string | number | null;
  transferCount?: string | number | null;
  isLoading?: boolean;
};

function isSystemTx(tx: { transaction_types?: Array<string> | null }) {
  const types = tx.transaction_types ?? [];
  return types.includes('op_stack_l1_attributes_transaction') || types.includes('op_stack_post_exec_transaction');
}

function formatUnits(value: string, decimals: string | null | undefined) {
  try {
    const places = Number(decimals || '0') || 0;
    const raw = BigInt(value || '0');
    const base = BigInt(10) ** BigInt(places);
    const whole = raw / base;
    const frac = (raw % base).toString().padStart(places, '0').slice(0, 4).replace(/0+$/, '');
    const wholeText = whole.toString().replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
    return frac ? `${ wholeText }.${ frac }` : wholeText;
  } catch {
    return value;
  }
}

type Hold = {
  value: string;
  token: {
    address_hash: string;
    symbol: string | null;
    name: string | null;
    decimals: string | null;
  };
};

const HoldRow = ({ item }: { item: Hold }) => {
  const { t } = useLocale();
  const router = useRouter();
  const open = React.useCallback(() => {
    router.push({ pathname: '/token/[hash]', query: { hash: item.token.address_hash } });
  }, [ item.token.address_hash, router ]);

  return (
    <Flex
      alignItems="center"
      gap={ 3 }
      px="16px"
      py="12px"
      borderBottomWidth="1px"
      borderColor="border.divider"
      cursor="pointer"
      onClick={ open }
    >
      <Flex
        boxSize="32px"
        borderRadius="8px"
        alignItems="center"
        justifyContent="center"
        bg="rgba(10, 120, 97, 0.10)"
        color="#0a7861"
        fontSize="11px"
        fontWeight={ 700 }
      >
        { (item.token.symbol || '?').slice(0, 3) }
      </Flex>
      <Box flex="1" minW={ 0 }>
        <Text fontWeight={ 600 } truncate>{ item.token.name }</Text>
        <Text fontSize="12.5px" color="text.secondary" truncate>{ t('tokDesc') }</Text>
      </Box>
      <Text fontWeight={ 600 }>
        { formatUnits(item.value, item.token.decimals) } { item.token.symbol }
      </Text>
    </Flex>
  );
};

type ActivityTx = {
  hash: string;
  timestamp: string | null;
  value: string | null;
  from: React.ComponentProps<typeof AddressEntity>['address'] | null;
  to: React.ComponentProps<typeof AddressEntity>['address'] | null;
};

const ActivityRow = ({ tx, wallet }: { tx: ActivityTx; wallet: string }) => {
  const { t } = useLocale();
  const router = useRouter();
  const open = React.useCallback(() => {
    router.push({ pathname: '/tx/[hash]', query: { hash: tx.hash } });
  }, [ router, tx.hash ]);
  const outgoing = tx.from?.hash?.toLowerCase() === wallet.toLowerCase();
  const other = outgoing ? tx.to : tx.from;
  const moved = Boolean(tx.value && tx.value !== '0');
  let actionLabel = t('actOn');
  if (moved && outgoing) {
    actionLabel = t('sentTo');
  } else if (moved) {
    actionLabel = t('recvFrom');
  }
  let sign = '';
  if (moved) {
    sign = outgoing ? '−' : '+';
  }

  return (
    <Flex
      alignItems="center"
      gap={ 3 }
      px="16px"
      py="12px"
      borderBottomWidth="1px"
      borderColor="border.divider"
      cursor="pointer"
      onClick={ open }
    >
      <Box flex="1" minW={ 0 }>
        <Flex alignItems="center" gap={ 2 } minW={ 0 }>
          <Text fontWeight={ 600 } flexShrink={ 0 }>{ actionLabel }</Text>
          { other && <AddressEntity address={ other } truncation="constant" noIcon noCopy/> }
        </Flex>
        <Flex fontSize="12.5px" color="text.secondary" gap={ 1 }>
          <TimeWithTooltip timestamp={ tx.timestamp } timeFormat="relative" enableIncrement/>
        </Flex>
      </Box>
      <Text fontWeight={ 600 } color={ outgoing ? 'red.600' : 'green.600' }>
        { sign }
        <NativeCoinValue amount={ tx.value || '0' } accuracy={ 4 }/>
      </Text>
    </Flex>
  );
};

const WalletScan = ({ hash, address, txCount, transferCount, isLoading }: Props) => {
  const { t } = useLocale();
  const router = useRouter();
  const openThisToken = React.useCallback(() => {
    router.push({ pathname: '/token/[hash]', query: { hash } });
  }, [ hash, router ]);
  const { isAdvanced } = useExplorerMode();
  const { hasCopied, copy } = useClipboard(hash);
  const shownHash = isAdvanced ? hash : `${ hash.slice(0, 6) }…${ hash.slice(-4) }`;
  const balancesQuery = useApiQuery('core:address_token_balances', {
    pathParams: { hash },
    queryOptions: { enabled: Boolean(hash) },
  });
  const txsQuery = useApiPaginatedQuery({
    resourceName: 'core:address_txs',
    pathParams: { hash },
    options: {
      enabled: Boolean(hash),
      placeholderData: generateListStub<'core:address_txs'>(TX_ITEM, 10, { next_page_params: {
        block_number: 9005713,
        index: 5,
        items_count: 50,
      } }),
    },
  });
  const balances = (Array.isArray(balancesQuery.data) ? balancesQuery.data : []).flatMap((item) => {
    if (!item.token || !item.value || item.value === '0') {
      return [];
    }
    if (item.token.type && item.token.type !== 'ERC-20') {
      return [];
    }
    return [ { token: item.token, value: item.value } ];
  });
  const waiting = txsQuery.isPlaceholderData || !txsQuery.isFetched;
  const txs = waiting ? [] : (txsQuery.data?.items ?? []).filter((tx) => {
    if (tx.hash === TX_HASH) {
      return false;
    }
    return isAdvanced || !isSystemTx(tx);
  }).slice(0, 25);
  const title = address?.name || (address?.is_contract ? t('contract') : t('wallet'));

  return (
    <Box mb={ 6 }>
      <Flex alignItems="center" gap={ 2 } flexWrap="wrap">
        <Text as="h1" fontSize="1.45rem" fontWeight={ 600 } lineHeight="1.25">{ title }</Text>
        { address?.is_contract && (
          <Text as="span" px="8px" py="2px" borderRadius="full" bg="blackAlpha.100" fontSize="13px" fontWeight={ 600 }>
            { t('contract') }
          </Text>
        ) }
        { address?.is_verified && (
          <Flex
            as="span"
            alignItems="center"
            gap={ 1 }
            px="8px"
            py="2px"
            borderRadius="full"
            bg="green.50"
            color="green.700"
            fontSize="13px"
            fontWeight={ 600 }
          >
            <SpriteIcon name="status/success" boxSize="14px"/>
            { t('codePub') }
          </Flex>
        ) }
      </Flex>
      <Text mt="6px" mb="16px" fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }}>
        { address?.is_contract ? t('contract') : t('walletSay') }
      </Text>
      { address?.token && (
        <ContentCard px="16px" py="12px" mb={ 4 }>
          <Flex alignItems="center" gap={ 3 } flexWrap="wrap">
            <Text>{ address.token.name || address.token.symbol }</Text>
            <Box
              as="button"
              fontWeight={ 600 }
              color="#0a7861"
              onClick={ openThisToken }
            >
              { t('tokens') }
            </Box>
          </Flex>
        </ContentCard>
      ) }
      <ContentCard px="16px" py="8px" mb={ 4 }>
        <Text fontSize="13px" color="text.secondary" pt={ 3 }>{ t('bal') }</Text>
        <Box fontSize="1.6rem" fontWeight={ 700 } pb={ 3 }>
          <NativeCoinValue amount={ address?.coin_balance || '0' } loading={ isLoading }/>
        </Box>
        <Flex justifyContent="space-between" gap={ 3 } py={ 3 } borderTopWidth="1px" borderColor="border.divider" alignItems="center" flexWrap="wrap">
          <Text color="text.secondary">{ t('addrL') }</Text>
          <Flex alignItems="center" gap={ 2 } minW={ 0 }>
            <Text fontFamily="mono" fontSize="13px" truncate>{ shownHash }</Text>
            <Box as="button" onClick={ copy } aria-label="copy" cursor="pointer">
              <SpriteIcon name={ hasCopied ? 'check' : 'copy' } boxSize="16px"/>
            </Box>
            <AddressQrCode hash={ hash } isLoading={ isLoading }/>
          </Flex>
        </Flex>
        { isAdvanced && (
          <>
            <Flex justifyContent="space-between" py={ 3 } borderTopWidth="1px" borderColor="border.divider">
              <Text color="text.secondary">{ t('txCount') }</Text>
              <Text fontWeight={ 600 }>{ Number(txCount || 0).toLocaleString() }</Text>
            </Flex>
            <Flex justifyContent="space-between" py={ 3 } borderTopWidth="1px" borderColor="border.divider">
              <Text color="text.secondary">{ t('tTr') }</Text>
              <Text fontWeight={ 600 }>{ Number(transferCount || 0).toLocaleString() }</Text>
            </Flex>
          </>
        ) }
      </ContentCard>
      { (!address?.is_contract || balances.length > 0) && (
        <ContentCard overflow="hidden" mb={ 4 }>
          <Text as="h3" px="16px" py="12px" fontSize="0.98rem" fontWeight={ 600 } borderBottomWidth="1px" borderColor="border.divider">
            { t('holds') }
          </Text>
          { balances.map((item) => (
            <HoldRow key={ item.token.address_hash } item={ item }/>
          )) }
          { !balancesQuery.isPlaceholderData && balances.length === 0 && (
            <Text py="28px" textAlign="center" color="text.secondary">{ t('noTok') }</Text>
          ) }
        </ContentCard>
      ) }
      <ContentCard overflow="hidden">
        <Text as="h3" px="16px" py="12px" fontSize="0.98rem" fontWeight={ 600 } borderBottomWidth="1px" borderColor="border.divider">
          { t('hist') }
        </Text>
        { waiting && Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={ index } loading h="58px" w="100%" borderRadius="0"/>
        )) }
        { !waiting && txs.map((tx, index) => (
          <ActivityRow key={ `${ tx.hash }-${ index }` } tx={ tx } wallet={ hash }/>
        )) }
        { !waiting && txs.length === 0 && (
          <Text py="28px" textAlign="center" color="text.secondary">{ t('emptyTx') }</Text>
        ) }
      </ContentCard>
    </Box>
  );
};

export default WalletScan;
