// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import { getTokenTransfersStub } from 'src/slices/token-transfer/stubs';
import { useTokenHoldersQuery } from 'src/slices/token/pages/details/holders/useTokenHoldersQuery';
import TxsTransferRow from 'src/slices/tx/pages/index/TxsTransferRow';

import { useLocale } from 'src/shared/i18n/LocaleProvider';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { route } from 'src/shared/router/routes';
import { useRouter } from 'src/shared/router/useRouter';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Link } from 'src/toolkit/chakra/link';
import { Skeleton } from 'src/toolkit/chakra/skeleton';

type Props = {
  token: schemas['Token'] | undefined;
  holders?: string | number | null;
  transfers?: string | number | null;
  verified?: boolean;
  isLoading?: boolean;
};

function formatSupply(value?: string | null, decimals?: string | null) {
  if (!value) {
    return '—';
  }
  try {
    const places = Number(decimals || '0') || 0;
    const raw = BigInt(value);
    const base = BigInt(10) ** BigInt(places);
    const whole = raw / base;
    const frac = (raw % base).toString().padStart(places, '0').slice(0, 2).replace(/0+$/, '');
    const wholeText = whole.toString().replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
    return frac ? `${ wholeText }.${ frac }` : wholeText;
  } catch {
    return value;
  }
}

function avatarHue(address: string) {
  let value = 0;
  const hex = (address || '').slice(2, 10);
  for (let i = 0; i < hex.length; i++) {
    const digit = parseInt(hex[i], 16);
    if (Number.isNaN(digit)) {
      continue;
    }
    value = value * 16 + digit;
  }
  return value % 360;
}

const AddressMark = ({ hash }: { hash: string }) => {
  const hue = avatarHue(hash);
  const next = (hue + 90) % 360;
  return (
    <Box
      boxSize="20px"
      borderRadius="full"
      flexShrink={ 0 }
      borderWidth="1px"
      borderColor="border.divider"
      style={{
        background: `conic-gradient(from ${ hue }deg, hsl(${ hue } 55% 48%), hsl(${ next } 60% 58%), hsl(${ hue } 55% 48%))`,
      }}
    />
  );
};

const Tile = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <ContentCard px="16px" py="14px">
    <Text fontSize="13px" color="text.secondary">{ label }</Text>
    <Text mt="6px" fontSize="1.35rem" fontWeight={ 600 } lineHeight="1.2">{ value }</Text>
  </ContentCard>
);

type TopHolderRowProps = {
  holder: schemas['TokenHolderResponse'];
  index: number;
  last: boolean;
  decimals?: string | null;
  symbol?: string | null;
};

const TopHolderRow = ({ holder, index, last, decimals, symbol }: TopHolderRowProps) => {
  const router = useRouter();
  const addressHash = holder.address.hash;
  const amount = 'token_id' in holder && holder.token_id ?
    `#${ holder.token_id }` :
    `${ formatSupply(holder.value, decimals) }${ symbol ? ` ${ symbol }` : '' }`;

  const openAddress = React.useCallback(() => {
    router.push({ pathname: '/address/[hash]', query: { hash: addressHash } });
  }, [ addressHash, router ]);
  const stopRowClick = React.useCallback((event: React.MouseEvent) => {
    event.stopPropagation();
  }, []);

  return (
    <Flex
      alignItems="center"
      gap="12px"
      px="16px"
      py="12px"
      cursor="pointer"
      borderBottomWidth={ last ? 0 : '1px' }
      borderColor="border.divider"
      _hover={{ bg: { _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' } }}
      onClick={ openAddress }
    >
      <Flex
        alignItems="center"
        justifyContent="center"
        boxSize="32px"
        borderRadius="8px"
        flexShrink={ 0 }
        bg={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' }}
        color="text.secondary"
        fontSize="13px"
        fontWeight={ 700 }
      >
        { index + 1 }
      </Flex>
      <Flex alignItems="center" gap="8px" minW={ 0 } flex="1" onClick={ stopRowClick }>
        <AddressMark hash={ addressHash }/>
        <AddressEntity
          address={ holder.address }
          truncation="constant"
          noIcon
          noCopy
          link={{
            color: { _light: '#0a7861', _dark: '#2cbb9b' },
            fontWeight: 500,
            _hover: { textDecoration: 'underline' },
          }}
        />
      </Flex>
      <Text fontWeight={ 600 } fontSize="14px" flexShrink={ 0 }>{ amount }</Text>
    </Flex>
  );
};

const TokenScan = ({ token, holders, transfers, verified, isLoading }: Props) => {
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const hash = token?.address_hash || '';
  const moves = useApiPaginatedQuery({
    resourceName: 'core:token_transfers',
    pathParams: { hash },
    options: {
      enabled: Boolean(hash),
      placeholderData: getTokenTransfersStub(),
    },
  });
  const items = (moves.data?.items ?? []).slice(0, 25);
  const holdersQuery = useTokenHoldersQuery({
    token,
    tokenId: undefined,
    enabled: isAdvanced && Boolean(token?.address_hash),
  });
  const topHolders = (holdersQuery.data?.items ?? []).slice(0, 10);
  const holdersLoading = holdersQuery.isPlaceholderData || !holdersQuery.isFetched;

  return (
    <Box mb={ 6 }>
      <Link href={ route({ pathname: '/tokens' }) } fontSize="sm" fontWeight={ 600 } mb={ 3 } display="inline-flex">
        ← { t('backTok') }
      </Link>
      <Flex alignItems="center" gap={ 2 } flexWrap="wrap" mb={ 1 }>
        <Text as="h1" fontSize="1.45rem" fontWeight={ 600 } lineHeight="1.25">
          { token?.name || t('tokens') }
        </Text>
        { token?.symbol && (
          <Text as="span" px="8px" py="2px" borderRadius="full" bg="rgba(243, 205, 82, 0.45)" fontSize="13px" fontWeight={ 600 }>
            { token.symbol }
          </Text>
        ) }
        { verified && (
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
      <Text mb="16px" fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }}>{ t('tokDesc') }</Text>
      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={ 3 } mb={ 4 }>
        <Tile label={ t('tHold') } value={ Number(holders ?? token?.holders_count ?? 0).toLocaleString() }/>
        <Tile label={ t('tSup') } value={ formatSupply(token?.total_supply, token?.decimals) }/>
        <Tile label={ t('tTr') } value={ Number(transfers ?? items.length).toLocaleString() }/>
      </Grid>
      { isAdvanced && token && (
        <ContentCard px="16px" py="8px" mb={ 4 }>
          <Flex justifyContent="space-between" gap={ 3 } py={ 3 } borderBottomWidth="1px" borderColor="border.divider">
            <Text color="text.secondary">{ t('tAddr') }</Text>
            <AddressEntity address={{ hash: token.address_hash }} truncation="constant" isLoading={ isLoading }/>
          </Flex>
          <Flex justifyContent="space-between" gap={ 3 } py={ 3 } borderBottomWidth="1px" borderColor="border.divider">
            <Text color="text.secondary">{ t('tType') }</Text>
            <Text fontWeight={ 600 }>{ token.type || 'ERC-20' }</Text>
          </Flex>
          <Flex justifyContent="space-between" gap={ 3 } py={ 3 }>
            <Text color="text.secondary">{ t('dec') }</Text>
            <Text fontWeight={ 600 }>{ token.decimals || '18' }</Text>
          </Flex>
        </ContentCard>
      ) }
      <ContentCard overflow="hidden" mb={ isAdvanced ? 4 : 0 }>
        <Text as="h3" px="16px" py="12px" fontSize="0.98rem" fontWeight={ 600 } borderBottomWidth="1px" borderColor="border.divider">
          { t('tokMoves') }
        </Text>
        { items.map((item, index) => (
          <TxsTransferRow key={ `${ item.transaction_hash }-${ item.log_index }-${ index }` } item={ item } isLoading={ moves.isPlaceholderData }/>
        )) }
        { !moves.isPlaceholderData && items.length === 0 && (
          <Text py="32px" textAlign="center" color="text.secondary">{ t('emptyTr') }</Text>
        ) }
      </ContentCard>
      { isAdvanced && (holdersLoading || topHolders.length > 0) && (
        <ContentCard overflow="hidden">
          <Text as="h3" px="16px" py="12px" fontSize="0.98rem" fontWeight={ 600 } borderBottomWidth="1px" borderColor="border.divider">
            { t('holdersTop') }
          </Text>
          { holdersLoading && Array.from({ length: 5 }, (_, index) => (
            <Flex key={ index } alignItems="center" gap="12px" px="16px" py="12px" borderBottomWidth={ index === 4 ? 0 : '1px' } borderColor="border.divider">
              <Skeleton loading boxSize="32px" borderRadius="8px"/>
              <Skeleton loading h="14px" w="140px" borderRadius="4px"/>
              <Skeleton loading h="14px" w="72px" borderRadius="4px" ms="auto"/>
            </Flex>
          )) }
          { !holdersLoading && topHolders.map((holder, index) => (
            <TopHolderRow
              key={ `${ holder.address.hash }-${ index }` }
              holder={ holder }
              index={ index }
              last={ index === topHolders.length - 1 }
              decimals={ token?.decimals }
              symbol={ token?.symbol }
            />
          )) }
        </ContentCard>
      ) }
    </Box>
  );
};

export default TokenScan;
