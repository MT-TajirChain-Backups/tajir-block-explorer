// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import { INTERNAL_TX } from 'src/slices/internal-tx/stubs';
import { LOG } from 'src/slices/log/stubs/log';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import LtrIsland from 'src/shared/i18n/LtrIsland';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { generateListStub } from 'src/shared/pagination/utils';
import AssetValue from 'src/shared/values/entity/AssetValue';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';

import TxTechDetails from './TxTechDetails';

const MAX_ROWS = 20;
const MAX_LOGS = 15;

type TxData = schemas['TransactionResponse'];

type Props = {
  data: TxData | undefined;
  isLoading?: boolean;
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Box borderTopWidth="1px" borderColor="border.divider">
    <Text
      as="h3"
      px={{ base: 4, lg: 5 }}
      pt={ 4 }
      pb={ 1 }
      fontSize="0.95rem"
      fontWeight={ 600 }
      color="text.secondary"
    >
      { title }
    </Text>
    <Box px={{ base: 4, lg: 5 }} pb={ 3 }>
      { children }
    </Box>
  </Box>
);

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

type MoveParty = {
  hash: string;
  name?: string | null;
  is_contract?: boolean | null;
  is_verified?: boolean | null;
} | null | undefined;

type MoveRowProps = {
  from?: MoveParty;
  to?: MoveParty;
  amount: React.ReactNode;
  isLoading?: boolean;
};

const Party = ({ address, isLoading }: { address: MoveParty; isLoading?: boolean }) => {
  if (!address?.hash) {
    return <Text>—</Text>;
  }
  return (
    <Flex alignItems="center" gap="6px" minW={ 0 }>
      { !isLoading && <AddressMark hash={ address.hash }/> }
      <AddressEntity address={ address } truncation="constant" noCopy noIcon isLoading={ isLoading }/>
    </Flex>
  );
};

const MoveRow = ({ from, to, amount, isLoading }: MoveRowProps) => (
  <Flex
    justifyContent="space-between"
    alignItems={{ base: 'flex-start', sm: 'center' }}
    gap={ 3 }
    py={ 2.5 }
    borderBottomWidth="1px"
    borderColor="border.divider"
    flexDir={{ base: 'column', sm: 'row' }}
    _last={{ borderBottomWidth: 0 }}
  >
    <Skeleton loading={ Boolean(isLoading) } minW={ 0 } maxW="100%">
      <LtrIsland>
        <Flex alignItems="center" gap={ 1.5 } flexWrap="wrap" minW={ 0 }>
          <Party address={ from } isLoading={ isLoading }/>
          <SpriteIcon name="arrows/east" boxSize={ 3.5 } color="text.secondary" flexShrink={ 0 }/>
          <Party address={ to } isLoading={ isLoading }/>
        </Flex>
      </LtrIsland>
    </Skeleton>
    <Skeleton loading={ Boolean(isLoading) } flexShrink={ 0 }>
      { amount }
    </Skeleton>
  </Flex>
);

function formatMoveAmount(params: {
  value?: string | null;
  decimals?: string | number | null;
  symbol?: string | null;
  isLoading?: boolean;
}) {
  if (!params.value) {
    return '—';
  }
  return (
    <AssetValue
      amount={ params.value }
      decimals={ params.decimals ?? config.chain.currency.decimals }
      accuracy={ 8 }
      loading={ params.isLoading }
      fontWeight={ 400 }
      fontSize="14px"
      color="text.secondary"
      asset={ params.symbol || config.chain.currency.symbol }
    />
  );
}

const TokenTransferRows = ({ items, isLoading }: { items: Array<schemas['TokenTransfer']>; isLoading?: boolean }) => (
  <>
    { items.slice(0, MAX_ROWS).map((item, index) => {
      const total = item.total;
      const amount = total && 'value' in total ? formatMoveAmount({
        value: total.value,
        decimals: total.decimals ?? item.token?.decimals,
        symbol: item.token?.symbol,
        isLoading,
      }) : '—';

      return (
        <MoveRow
          key={ `${ item.transaction_hash || 'tt' }-${ index }` }
          from={ item.from }
          to={ item.to }
          amount={ amount }
          isLoading={ isLoading }
        />
      );
    }) }
  </>
);

const InternalTxRows = ({ items, isLoading }: { items: Array<schemas['InternalTransaction']>; isLoading?: boolean }) => (
  <>
    { items.slice(0, MAX_ROWS).map((item, index) => (
      <MoveRow
        key={ `${ item.index ?? index }-${ item.transaction_hash || 'itx' }` }
        from={ item.from }
        to={ item.to || item.created_contract }
        amount={ formatMoveAmount({
          value: item.value || '0',
          decimals: config.chain.currency.decimals,
          symbol: config.chain.currency.symbol,
          isLoading,
        }) }
        isLoading={ isLoading }
      />
    )) }
  </>
);

const CodeBlock = ({ children, maxH = '120px' }: { children: string; maxH?: string }) => (
  <Box
    as="pre"
    m={ 0 }
    mt={ 2 }
    p="12px 14px"
    w="100%"
    maxW="100%"
    maxH={ maxH }
    overflow="auto"
    borderWidth="1px"
    borderColor="border.divider"
    borderRadius="md"
    bg={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' }}
    fontFamily="mono"
    fontSize="12.5px"
    fontWeight={ 400 }
    lineHeight="1.6"
    whiteSpace="pre"
    dir="ltr"
    textAlign="start"
  >
    { children }
  </Box>
);

const LogRows = ({ items, isLoading }: { items: Array<schemas['Log']>; isLoading?: boolean }) => (
  <>
    { items.slice(0, MAX_LOGS).map((item, index) => {
      const topics = (item.topics || []).filter(Boolean).join('\n');
      const body = [ topics, item.data && item.data !== '0x' ? item.data : '' ].filter(Boolean).join('\n');
      return (
        <Box
          key={ `${ item.index ?? index }-${ item.address?.hash || 'log' }` }
          py={ 2.5 }
          borderBottomWidth="1px"
          borderColor="border.divider"
          _last={{ borderBottomWidth: 0 }}
        >
          <Skeleton loading={ Boolean(isLoading) }>
            <LtrIsland>
              <Flex alignItems="center" gap={ 2 } flexWrap="wrap">
                <Party address={ item.address } isLoading={ isLoading }/>
                { item.decoded?.method_call && (
                  <Text fontFamily="mono" fontSize="13px" color="text.secondary">
                    { item.decoded.method_call }
                  </Text>
                ) }
              </Flex>
            </LtrIsland>
            { body && <CodeBlock>{ body }</CodeBlock> }
          </Skeleton>
        </Box>
      );
    }) }
  </>
);

const TxAdvancedSections = ({ data, isLoading }: Props) => {
  const { t } = useLocale();
  const hash = data?.hash;
  const canFetchExtras = Boolean(hash) && Boolean(data?.status) && !isLoading;

  const embeddedTransfers = (data?.token_transfers || []).filter(Boolean);
  const needTransferFetch = canFetchExtras && (embeddedTransfers.length === 0 || Boolean(data?.token_transfers_overflow));

  const transfersQuery = useApiPaginatedQuery({
    resourceName: 'core:tx_token_transfers',
    pathParams: { hash },
    options: {
      enabled: needTransferFetch,
    },
  });

  const internalQuery = useApiPaginatedQuery({
    resourceName: 'core:tx_internal_txs',
    pathParams: { hash },
    options: {
      enabled: canFetchExtras && config.slices.internalTx.isEnabled,
      placeholderData: generateListStub<'core:tx_internal_txs'>(INTERNAL_TX, 1, { next_page_params: null, meta: { message: null, status: 1 } }),
    },
  });

  const logsQuery = useApiPaginatedQuery({
    resourceName: 'core:tx_logs',
    pathParams: { hash },
    options: {
      enabled: canFetchExtras,
      placeholderData: generateListStub<'core:tx_logs'>(LOG, 1, { next_page_params: null }),
    },
  });

  const fetchedTransfers = (!transfersQuery.isPlaceholderData && transfersQuery.data?.items) || [];
  const tokenTransfers = fetchedTransfers.length > 0 ? fetchedTransfers : embeddedTransfers;
  const showTokenTransfers = tokenTransfers.length > 0;

  const internalItems = (!internalQuery.isPlaceholderData && internalQuery.data?.items) || [];
  const logItems = (!logsQuery.isPlaceholderData && logsQuery.data?.items) || [];
  const showInternal = config.slices.internalTx.isEnabled && internalItems.length > 0;
  const showLogs = logItems.length > 0;

  if (!data) {
    return null;
  }

  return (
    <>
      <Section title={ t('techD') }>
        <TxTechDetails data={ data } isLoading={ isLoading } embedded/>
      </Section>

      { showTokenTransfers && (
        <Section title={ t('tokMovesTx') }>
          <TokenTransferRows items={ tokenTransfers } isLoading={ isLoading }/>
        </Section>
      ) }

      { showInternal && (
        <Section title={ t('internal') }>
          <InternalTxRows items={ internalItems } isLoading={ internalQuery.isPlaceholderData }/>
        </Section>
      ) }

      { showLogs && (
        <Section title={ t('logs') }>
          <LogRows items={ logItems } isLoading={ logsQuery.isPlaceholderData }/>
        </Section>
      ) }
    </>
  );
};

export default React.memo(TxAdvancedSections);
