// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';

import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';
import AssetValue from 'src/shared/values/entity/AssetValue';
import SpriteIcon from 'src/sprite/SpriteIcon';

type Props = {
  item: schemas['TokenTransfer'];
  isLoading?: boolean;
};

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

function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
}

function transferAmount(item: schemas['TokenTransfer']) {
  if (item.total && 'value' in item.total && item.total.value !== null && item.total.value !== undefined) {
    return {
      value: item.total.value,
      decimals: item.total.decimals || item.token.decimals || '0',
      symbol: item.token.symbol || '',
    };
  }
  if (item.total && 'token_id' in item.total && item.total.token_id) {
    return { id: item.total.token_id, symbol: item.token.symbol || '' };
  }
  return null;
}

function transferMethod(item: schemas['TokenTransfer']) {
  const method = item.method?.split('(')[0];
  if (!method || method.startsWith('0x') || /^(?:system|transfer|call)$/i.test(method)) {
    return '';
  }
  return method.slice(0, 22);
}

const TxsTransferRow = ({ item, isLoading }: Props) => {
  const router = useRouter();
  const { t } = useLocale();
  const method = transferMethod(item);
  const amount = transferAmount(item);
  const hash = item.transaction_hash;
  const shortHash = hash ? `${ hash.slice(0, 8) }…${ hash.slice(-4) }` : '';
  const addressLink = {
    color: { _light: '#0a7861', _dark: '#2cbb9b' },
    fontWeight: 500,
    _hover: { textDecoration: 'underline' },
  };

  const openTx = React.useCallback(() => {
    if (!hash || isLoading) {
      return;
    }
    router.push({ pathname: '/tx/[hash]', query: { hash } });
  }, [ hash, isLoading, router ]);

  const party = (address: React.ComponentProps<typeof AddressEntity>['address']) => (
    <Flex alignItems="center" gap="6px" w="148px" maxW="148px" minW={ 0 } flexShrink={ 0 } overflow="hidden">
      <AddressMark hash={ address.hash }/>
      <AddressEntity
        address={ address }
        isLoading={ isLoading }
        noIcon
        noCopy
        truncation="constant"
        link={ addressLink }
        maxW="100%"
        overflow="hidden"
      />
    </Flex>
  );

  const parties = (
    <Flex alignItems="center" gap="8px" minW={ 0 } onClick={ stopRowClick }>
      { party(item.from) }
      <SpriteIcon name="arrows/east" boxSize="14px" color="text.secondary" flexShrink={ 0 }/>
      { item.to ? party(item.to) : <Box w="148px" flexShrink={ 0 }/> }
    </Flex>
  );

  const when = (
    <TimeWithTooltip
      timestamp={ item.timestamp }
      enableIncrement
      timeFormat="relative"
      isLoading={ isLoading }
      color="text.secondary"
      fontSize="12.5px"
    />
  );

  let amountNode: React.ReactNode = null;
  if (amount && 'value' in amount) {
    amountNode = (
      <AssetValue
        amount={ amount.value }
        decimals={ amount.decimals }
        accuracy={ 4 }
        loading={ isLoading }
        fontWeight={ 600 }
        fontSize="14px"
        asset={ amount.symbol }
      />
    );
  } else if (amount) {
    amountNode = (
      <Text fontWeight={ 600 } fontSize="14px">#{ amount.id } { amount.symbol }</Text>
    );
  }

  return (
    <Box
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
        lg: '32px minmax(0, 1fr) minmax(0, 1.3fr) 156px',
      }}
      _hover={{ bg: { _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' } }}
      onClick={ openTx }
    >
      <Flex
        alignItems="center"
        justifyContent="center"
        boxSize="32px"
        borderRadius="8px"
        bg="rgba(10, 120, 97, 0.10)"
        color="#0a7861"
      >
        <SpriteIcon name="tokens" boxSize="14px"/>
      </Flex>

      <Flex direction="column" minW={ 0 } gap="2px">
        <Text fontSize="14px" fontWeight={ 600 } lineHeight="1.3" truncate>
          { t('txToken') }
          { !isLoading && method && (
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
      </Flex>

      <Box display={{ base: 'block', lg: 'none' }} gridColumn="2" minW={ 0 }>
        { parties }
      </Box>
      <Box display={{ base: 'none', lg: 'block' }} minW={ 0 }>
        { parties }
      </Box>

      <Flex
        direction="column"
        alignItems={{ base: 'flex-start', lg: 'flex-end' }}
        gridColumn={{ base: '2', lg: 'auto' }}
        w={{ lg: '156px' }}
        minW={ 0 }
        flexShrink={ 0 }
      >
        { amountNode }
      </Flex>
    </Box>
  );
};

export default React.memo(TxsTransferRow);
