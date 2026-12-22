// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import useVerifiedContractsQuery from 'src/slices/contract/hooks/useVerifiedContractsQuery';
import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';

import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import Pagination from 'src/shared/pagination/Pagination';
import { useRouter } from 'src/shared/router/useRouter';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { FilterInput } from 'src/toolkit/components/filters/FilterInput';

function shortHash(value: string) {
  return value.length > 12 ? `${ value.slice(0, 6) }…${ value.slice(-4) }` : value;
}

const ContractRow = ({
  item,
  last,
  isAdvanced,
}: {
  item: schemas['SmartContractListItem'];
  last: boolean;
  isAdvanced: boolean;
}) => {
  const { t } = useLocale();
  const router = useRouter();
  const hash = item.address?.hash || '';
  const open = React.useCallback(() => {
    if (!hash) {
      return;
    }
    router.push({ pathname: '/address/[hash]', query: { hash } });
  }, [ hash, router ]);

  return (
    <Flex
      alignItems="center"
      cursor="pointer"
      onClick={ open }
      gap="12px"
      px="16px"
      py="12px"
      minW={ 0 }
      borderBottomWidth={ last ? 0 : '1px' }
      borderColor="border.divider"
      _hover={{ bg: { _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' } }}
    >
      <Flex
        alignItems="center"
        justifyContent="center"
        boxSize="36px"
        borderRadius="10px"
        flexShrink={ 0 }
        bg={{ _light: 'rgba(10, 120, 97, 0.10)', _dark: 'rgba(44, 187, 155, 0.18)' }}
        color={{ _light: '#0a7861', _dark: '#2cbb9b' }}
      >
        <SpriteIcon name="transactions" boxSize="16px"/>
      </Flex>
      <Box minW={ 0 } flex="1">
        <Text fontSize="14px" fontWeight={ 600 } lineHeight="1.3" truncate>
          { item.address?.name || t('contract') }
        </Text>
        <Flex alignItems="center" minW={ 0 } gap="6px" color="text.secondary">
          <Text fontSize="12.5px" color="inherit" lineHeight="1.3" fontFamily="mono" truncate>
            { shortHash(hash) }
          </Text>
          { isAdvanced && item.compiler_version && (
            <Text fontSize="12.5px" color="inherit" lineHeight="1.3" truncate>
              { `· ${ item.compiler_version.split('+')[0] }` }
            </Text>
          ) }
          { item.verified_at && (
            <>
              <Text fontSize="12.5px" color="inherit">·</Text>
              <TimeWithTooltip
                timestamp={ item.verified_at }
                timeFormat="relative"
                color="text.secondary"
                fontSize="12.5px"
              />
            </>
          ) }
        </Flex>
      </Box>
      <Flex
        as="span"
        alignItems="center"
        gap={ 1 }
        px="8px"
        py="2px"
        borderRadius="full"
        bg={{ _light: 'green.50', _dark: 'rgba(44, 187, 155, 0.18)' }}
        color={{ _light: 'green.700', _dark: '#2cbb9b' }}
        fontSize="12px"
        fontWeight={ 600 }
        flexShrink={ 0 }
      >
        <SpriteIcon name="status/success" boxSize="14px"/>
        { t('codePub') }
      </Flex>
    </Flex>
  );
};

const ContractSkeleton = ({ last }: { last: boolean }) => (
  <Flex
    alignItems="center"
    gap="12px"
    px="16px"
    py="12px"
    borderBottomWidth={ last ? 0 : '1px' }
    borderColor="border.divider"
  >
    <Skeleton loading boxSize="36px" borderRadius="10px"/>
    <Box minW={ 0 } flex="1">
      <Skeleton loading h="14px" w="180px" borderRadius="4px" mb="6px"/>
      <Skeleton loading h="12px" w="260px" borderRadius="4px"/>
    </Box>
    <Skeleton loading h="18px" w="92px" borderRadius="full"/>
  </Flex>
);

const VerifiedContracts = () => {
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const { query, searchTerm, onSearchTermChange } = useVerifiedContractsQuery();
  const isLoading = query.isPlaceholderData || !query.isFetched;
  const items = isLoading ? [] : (query.data?.items ?? []);

  return (
    <Box>
      <Text as="h1" fontSize="1.45rem" fontWeight={ 600 } lineHeight="1.25" letterSpacing="-0.01em">
        { t('d5') }
      </Text>
      <Text mt="6px" mb="16px" fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }}>
        { t('contractsP') }
      </Text>
      <Box mb="12px" maxW="420px">
        <FilterInput
          w="100%"
          size="sm"
          onChange={ onSearchTermChange }
          placeholder={ t('searchContracts') }
          initialValue={ searchTerm }
        />
      </Box>
      <ContentCard overflow="hidden">
        { isLoading && Array.from({ length: 8 }, (_, index) => (
          <ContractSkeleton key={ index } last={ index === 7 }/>
        )) }
        { !isLoading && items.map((item, index) => (
          <ContractRow
            key={ item.address?.hash || String(index) }
            item={ item }
            last={ index === items.length - 1 }
            isAdvanced={ isAdvanced }
          />
        )) }
        { !isLoading && items.length === 0 && (
          <Text py="38px" textAlign="center" color="text.secondary">{ t('noContracts') }</Text>
        ) }
        { !isLoading && query.pagination.isVisible && (
          <Flex
            justifyContent="flex-end"
            px="16px"
            py="10px"
            borderTopWidth="1px"
            borderColor="rgba(14, 30, 25, 0.10)"
            bg={{ _light: '#eef0ec', _dark: '#101412' }}
          >
            <Pagination { ...query.pagination }/>
          </Flex>
        ) }
      </ContentCard>
    </Box>
  );
};

export default VerifiedContracts;
