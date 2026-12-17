// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import { getTokenTransfersStub } from 'src/slices/token-transfer/stubs';
import TxsTransferRow from 'src/slices/tx/pages/index/TxsTransferRow';

import { useLocale } from 'src/shared/i18n/LocaleProvider';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { route } from 'src/shared/router/routes';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Link } from 'src/toolkit/chakra/link';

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

const Tile = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <ContentCard px="16px" py="14px">
    <Text fontSize="13px" color="text.secondary">{ label }</Text>
    <Text mt="6px" fontSize="1.35rem" fontWeight={ 600 } lineHeight="1.2">{ value }</Text>
  </ContentCard>
);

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
      <ContentCard overflow="hidden">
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
    </Box>
  );
};

export default TokenScan;
