// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import BlockTechDetails from 'src/slices/block/pages/details/BlockTechDetails';
import { INTERNAL_TX } from 'src/slices/internal-tx/stubs';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import LtrIsland from 'src/shared/i18n/LtrIsland';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { generateListStub } from 'src/shared/pagination/utils';
import AssetValue from 'src/shared/values/entity/AssetValue';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';

const MAX_ROWS = 20;

type Props = {
  data: schemas['BlockResponse'] | undefined;
  heightOrHash: string;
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

const MoveRow = ({
  from,
  to,
  amount,
  isLoading,
}: {
  from?: MoveParty;
  to?: MoveParty;
  amount: React.ReactNode;
  isLoading?: boolean;
}) => (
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

const InternalTxRows = ({ items, isLoading }: { items: Array<schemas['InternalTransaction']>; isLoading?: boolean }) => (
  <>
    { items.slice(0, MAX_ROWS).map((item, index) => (
      <MoveRow
        key={ `${ item.index ?? index }-${ item.transaction_hash || 'itx' }` }
        from={ item.from }
        to={ item.to || item.created_contract }
        amount={
          item.value ? (
            <AssetValue
              amount={ item.value }
              decimals={ config.chain.currency.decimals }
              accuracy={ 8 }
              loading={ isLoading }
              fontWeight={ 400 }
              fontSize="14px"
              color="text.secondary"
              asset={ config.chain.currency.symbol }
            />
          ) : '—'
        }
        isLoading={ isLoading }
      />
    )) }
  </>
);

const BlockAdvancedSections = ({ data, heightOrHash, isLoading }: Props) => {
  const { t } = useLocale();
  const canFetch = Boolean(heightOrHash) && !isLoading && Boolean(data);

  const internalQuery = useApiPaginatedQuery({
    resourceName: 'core:block_internal_txs',
    pathParams: { height_or_hash: heightOrHash },
    options: {
      enabled: canFetch && config.slices.internalTx.isEnabled,
      placeholderData: generateListStub<'core:block_internal_txs'>(INTERNAL_TX, 1, {
        next_page_params: null,
        meta: { message: null, status: 1 },
      }),
    },
  });

  const internalItems = (!internalQuery.isPlaceholderData && internalQuery.data?.items) || [];
  const showInternal = config.slices.internalTx.isEnabled && internalItems.length > 0;

  if (!data) {
    return null;
  }

  return (
    <>
      <Section title={ t('techD') }>
        <BlockTechDetails data={ data } isLoading={ isLoading }/>
      </Section>

      { showInternal && (
        <Section title={ t('internal') }>
          <InternalTxRows items={ internalItems } isLoading={ internalQuery.isPlaceholderData }/>
        </Section>
      ) }
    </>
  );
};

export default React.memo(BlockAdvancedSections);
