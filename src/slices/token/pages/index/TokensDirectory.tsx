// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import { ContentCard } from 'src/slices/home/components/cards';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import useTokensQuery from 'src/slices/token/hooks/useTokensQuery';

import { useLocale } from 'src/shared/i18n/LocaleProvider';
import Pagination from 'src/shared/pagination/Pagination';
import { useRouter } from 'src/shared/router/useRouter';

import { Skeleton } from 'src/toolkit/chakra/skeleton';

function shortHash(value: string) {
  return value.length > 12 ? `${ value.slice(0, 6) }…${ value.slice(-4) }` : value;
}

type TokenRowItem = {
  address_hash: string;
  symbol: string | null;
  name: string | null;
  holders_count: string | null;
};

const TokenRow = ({
  token,
  index,
  last,
  isAdvanced,
}: {
  token: TokenRowItem;
  index: number;
  last: boolean;
  isAdvanced: boolean;
}) => {
  const { t } = useLocale();
  const router = useRouter();
  const open = React.useCallback(() => {
    router.push({ pathname: '/token/[hash]', query: { hash: token.address_hash } });
  }, [ router, token.address_hash ]);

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
        bg={ index % 2 ? 'rgba(10, 120, 97, 0.10)' : 'rgba(243, 205, 82, 0.35)' }
        color={ index % 2 ? '#0a7861' : '#7a5800' }
        fontSize="12px"
        fontWeight={ 700 }
      >
        { (token.symbol || token.name || '?').slice(0, 3) }
      </Flex>
      <Box minW={ 0 } flex="1">
        <Text fontSize="14px" fontWeight={ 600 } lineHeight="1.3" truncate>
          { token.name || t('tokens') }
          { token.symbol && (
            <Text as="span" fontWeight={ 500 } color="text.secondary" ms={ 2 }>{ token.symbol }</Text>
          ) }
        </Text>
        <Text fontSize="12.5px" color="text.secondary" lineHeight="1.3" truncate>
          { t('tokDesc') }
          { isAdvanced && token.address_hash ? ` · ${ shortHash(token.address_hash) }` : '' }
        </Text>
      </Box>
      <Flex direction="column" alignItems="flex-end" flexShrink={ 0 }>
        <Text fontWeight={ 600 } fontSize="14px">{ Number(token.holders_count || 0).toLocaleString() }</Text>
        <Text fontSize="12px" color="text.secondary">{ t('tHold') }</Text>
      </Flex>
    </Flex>
  );
};

const TokenSkeleton = ({ last }: { last: boolean }) => (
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
    <Skeleton loading h="14px" w="48px" borderRadius="4px"/>
  </Flex>
);

const TokensDirectory = () => {
  const { t } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const { query } = useTokensQuery({ enabled: true });
  const isLoading = query.isPlaceholderData || !query.isFetched;
  const items = isLoading ? [] : (query.data?.items ?? []).filter((token) => token.name !== 'Stub Token (goerli)');

  return (
    <Box>
      <Text as="h1" fontSize="1.45rem" fontWeight={ 600 } lineHeight="1.25" letterSpacing="-0.01em">
        { t('tokens') }
      </Text>
      <Text mt="6px" mb="16px" fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }}>
        { t('tokensP') }
      </Text>
      <ContentCard overflow="hidden">
        { isLoading && Array.from({ length: 8 }, (_, index) => (
          <TokenSkeleton key={ index } last={ index === 7 }/>
        )) }
        { !isLoading && items.map((token, index) => (
          <TokenRow
            key={ token.address_hash }
            token={ token }
            index={ index }
            last={ index === items.length - 1 }
            isAdvanced={ isAdvanced }
          />
        )) }
        { !isLoading && items.length === 0 && (
          <Text py="38px" textAlign="center" color="text.secondary">{ t('noTok') }</Text>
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

export default TokensDirectory;
