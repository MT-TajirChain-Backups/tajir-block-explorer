// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import TxFee from 'src/slices/tx/components/TxFee';

import config from 'src/config';
import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';
import NativeCoinValue from 'src/shared/values/entity/NativeCoinValue';
import type { IconName } from 'src/sprite/SpriteIcon';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';

type Props = {
  tx: schemas['Transaction'];
  isLoading?: boolean;
  nameSystem?: boolean;
};

function iconBg(tone: 'gold' | 'teal' | 'muted') {
  if (tone === 'gold') {
    return 'rgba(243, 205, 82, 0.28)';
  }
  if (tone === 'teal') {
    return 'rgba(10, 120, 97, 0.10)';
  }
  return { _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' };
}

function iconColor(tone: 'gold' | 'teal' | 'muted') {
  if (tone === 'gold') {
    return '#7a5800';
  }
  if (tone === 'teal') {
    return '#0a7861';
  }
  return 'text.secondary';
}

function rowIcon(tx: schemas['Transaction']): { name: IconName; tone: 'gold' | 'teal' | 'muted' } {
  const types = tx.transaction_types ?? [];
  if (types.includes('token_transfer') || types.includes('token_creation')) {
    return { name: 'tokens', tone: 'teal' };
  }
  if (types.includes('coin_transfer')) {
    return { name: 'arrows/east', tone: 'gold' };
  }
  return { name: 'transactions', tone: 'muted' };
}

function rowKind(tx: schemas['Transaction'], systemLabel: string) {
  const types = tx.transaction_types ?? [];
  if (types.includes('op_stack_l1_attributes_transaction') || types.includes('op_stack_post_exec_transaction')) {
    return systemLabel;
  }
  if (types.includes('token_transfer') || types.includes('token_creation')) {
    return 'Token transfer';
  }
  if (types.includes('contract_creation')) {
    return 'Contract creation';
  }
  if (types.includes('coin_transfer') || (tx.value && tx.value !== '0' && !types.includes('contract_call'))) {
    return 'Transfer';
  }
  return 'Contract action';
}

function rowMethod(tx: schemas['Transaction']) {
  const method = tx.method?.split('(')[0];
  if (!method || method.startsWith('0x') || /^(?:system|transfer|call)$/i.test(method)) {
    return '';
  }
  return method.slice(0, 22);
}

function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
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

const LatestTxRow = ({ tx, isLoading, nameSystem }: Props) => {
  const router = useRouter();
  const { t } = useLocale();
  const dataTo = tx.to ? tx.to : tx.created_contract;
  const icon = rowIcon(tx);
  const kind = rowKind(tx, nameSystem ? t('sysTx') : '');
  const method = rowMethod(tx);
  const addressLink = {
    color: { _light: '#0a7861', _dark: '#2cbb9b' },
    fontWeight: 500,
    _hover: { textDecoration: 'underline' },
  };
  const failed = tx.status === 'error';
  const shortHash = tx.hash ? `${ tx.hash.slice(0, 8) }…${ tx.hash.slice(-4) }` : '';

  const openTx = React.useCallback(() => {
    if (!tx.hash || isLoading) {
      return;
    }
    router.push({ pathname: '/tx/[hash]', query: { hash: tx.hash } });
  }, [ isLoading, router, tx.hash ]);

  const parties = (
    <Flex alignItems="center" gap="6px" minW={ 0 } flexWrap="wrap" onClick={ stopRowClick }>
      { !isLoading && <AddressMark hash={ tx.from.hash }/> }
      <AddressEntity
        address={ tx.from }
        isLoading={ isLoading }
        noIcon
        noCopy
        truncation="constant"
        link={ addressLink }
      />
      { !isLoading && <SpriteIcon name="arrows/east" boxSize="14px" color="text.secondary" flexShrink={ 0 }/> }
      { dataTo && (
        <>
          { !isLoading && <AddressMark hash={ dataTo.hash }/> }
          <AddressEntity
            address={ dataTo }
            isLoading={ isLoading }
            noIcon
            noCopy
            truncation="constant"
            link={ addressLink }
          />
        </>
      ) }
    </Flex>
  );

  const when = (
    <>
      <TimeWithTooltip
        timestamp={ tx.timestamp }
        enableIncrement
        timeFormat="relative"
        isLoading={ isLoading }
        color="text.secondary"
        fontSize="12.5px"
      />
      { failed ? ' · Failed' : '' }
    </>
  );

  return (
    <Box
      data-home-tx=""
      display="grid"
      alignItems="center"
      columnGap="12px"
      rowGap="6px"
      px="16px"
      py="11px"
      borderBottomWidth="1px"
      borderColor="border.divider"
      cursor={ isLoading ? 'default' : 'pointer' }
      gridTemplateColumns={{
        base: '32px minmax(0, 1fr)',
        lg: '32px minmax(0, 1fr) minmax(0, 1.3fr) auto',
      }}
      _hover={{ bg: { _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' } }}
      onClick={ openTx }
    >
      { isLoading ? (
        <Skeleton loading boxSize="32px" borderRadius="8px"/>
      ) : (
        <Flex
          alignItems="center"
          justifyContent="center"
          boxSize="32px"
          borderRadius="8px"
          gridRow="auto"
          bg={ iconBg(icon.tone) }
          color={ iconColor(icon.tone) }
        >
          <SpriteIcon name={ icon.name } boxSize="14px"/>
        </Flex>
      ) }

      <Flex direction="column" minW={ 0 } gap="6px">
        { isLoading ? (
          <>
            <Skeleton loading h="14px" w="148px" borderRadius="4px"/>
            <Skeleton loading h="12px" w="196px" borderRadius="4px"/>
          </>
        ) : (
          <>
            <Text fontSize="14px" fontWeight={ 600 } lineHeight="1.3" truncate>
              { kind }
              { kind && method && (
                <Text as="span" fontFamily="mono" fontWeight={ 400 } color="text.secondary" ms={ 2 }>
                  { method }
                </Text>
              ) }
            </Text>
            <Flex fontSize="12.5px" color="text.secondary" lineHeight="1.3" minW={ 0 } overflow="hidden" alignItems="center" gap={ 1 }>
              <Text as="span" fontFamily="mono" flexShrink={ 0 }>{ shortHash }</Text>
              <Text as="span">·</Text>
              { when }
            </Flex>
          </>
        ) }
      </Flex>

      <Box display={{ base: 'block', lg: 'none' }} gridColumn="2" minW={ 0 }>
        { parties }
      </Box>

      <Box display={{ base: 'none', lg: 'block' }} minW={ 0 }>
        { parties }
      </Box>

      { !config.slices.tx.hiddenFields?.value && (
        <Flex
          direction="column"
          alignItems={{ base: 'flex-start', lg: 'flex-end' }}
          gridColumn={{ base: '2', lg: 'auto' }}
          flexShrink={ 0 }
        >
          <NativeCoinValue amount={ tx.value } accuracy={ 4 } loading={ isLoading } fontWeight={ 600 } fontSize="14px"/>
          { !config.slices.tx.hiddenFields?.tx_fee && (
            <Flex fontSize="12.5px" color="text.secondary" whiteSpace="nowrap" alignItems="center" gap={ 1 }>
              { isLoading ? (
                <Skeleton loading h="12px" w="72px" borderRadius="4px"/>
              ) : (
                <>
                  <Box as="span">{ t('fee') }</Box>
                  <TxFee tx={ tx } accuracy={ 6 } loading={ isLoading } fontSize="12.5px"/>
                </>
              ) }
            </Flex>
          ) }
        </Flex>
      ) }
    </Box>
  );
};

export default React.memo(LatestTxRow);
