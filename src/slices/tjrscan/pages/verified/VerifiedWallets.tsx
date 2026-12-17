// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';

import { ContentCard, ListCard } from 'src/slices/home/components/cards';
import { useExplorerModeOptional } from 'src/slices/home/hooks/useExplorerMode';
import {
  getWalletShare,
  TJR_TOTAL_SUPPLY,
  VERIFIED_WALLETS,
} from 'src/slices/tjrscan/config/verifiedWallets';
import useVerifiedWalletBalances, {
  getWalletLiveAmount,
} from 'src/slices/tjrscan/hooks/useVerifiedWalletBalances';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import {
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRoot,
  TableRow,
  TableContainerScrollable,
} from 'src/toolkit/chakra/table';

const ShareBar = ({ pct }: { pct: number }) => (
  <Flex alignItems="center" gap={ 2.5 } minW="140px">
    <Text as="span" fontVariantNumeric="tabular-nums" minW="52px" fontSize="sm">
      { pct.toLocaleString(undefined, { maximumFractionDigits: 2 }) }%
    </Text>
    <Box flex="1" h="6px" borderRadius="full" bg={{ _light: 'blackAlpha.100', _dark: 'whiteAlpha.200' }} overflow="hidden">
      <Box
        h="100%"
        w={ `${ Math.max(2, Math.min(100, pct * 4)) }%` }
        maxW="100%"
        bg="#F3CD52"
        borderRadius="full"
      />
    </Box>
  </Flex>
);

type WalletRowProps = {
  wallet: typeof VERIFIED_WALLETS[number];
  index: number;
  amount: number;
  pct: number;
  isAr: boolean;
  isAdvanced: boolean;
  isLoading: boolean;
  onOpen: (index: number) => void;
};

const WalletRow = ({
  wallet,
  index,
  amount,
  pct,
  isAr,
  isAdvanced,
  isLoading,
  onOpen,
}: WalletRowProps) => {
  const handleClick = React.useCallback(() => {
    onOpen(index);
  }, [ index, onOpen ]);

  return (
    <TableRow
      cursor="pointer"
      onClick={ handleClick }
      _hover={{ bg: 'table.row.hover' }}
    >
      <TableCell>
        <Flex alignItems="center" gap={ 2 } flexWrap="wrap">
          <Text as="b" fontWeight={ 700 }>
            { isAr ? wallet.nameAr : wallet.nameEn }
          </Text>
          <SpriteIcon name="check" boxSize={ 4 } color="green.500"/>
        </Flex>
        { isAdvanced && (
          <Text mt={ 1 } fontFamily="mono" fontSize="xs" color="text.secondary" dir="ltr">
            { `${ wallet.address.slice(0, 6) }…${ wallet.address.slice(-4) }` }
          </Text>
        ) }
      </TableCell>
      <TableCell>
        <Text fontSize="sm" color="text.secondary">
          { isAr ? wallet.purposeAr : wallet.purposeEn }
        </Text>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ isLoading } display="inline-block" minW="80px">
          <Text as="b" fontWeight={ 700 } fontVariantNumeric="tabular-nums">
            { amount.toLocaleString(undefined, { maximumFractionDigits: 2 }) }
            { ' ' }
            TJR
          </Text>
        </Skeleton>
      </TableCell>
      <TableCell>
        <Skeleton loading={ isLoading }>
          <ShareBar pct={ pct }/>
        </Skeleton>
      </TableCell>
    </TableRow>
  );
};

const VerifiedWallets = () => {
  const { t, locale } = useLocale();
  const router = useRouter();
  const isAdvanced = useExplorerModeOptional()?.isAdvanced ?? false;
  const isAr = locale === 'ar';
  const isTestnet = config.chain.isTestnet;
  const { balances, asOf, isLoading } = useVerifiedWalletBalances();

  const handleRow = React.useCallback((index: number) => {
    router.push({ pathname: '/verified/[id]', query: { id: String(index) } });
  }, [ router ]);

  return (
    <Box maxW="1200px" mx="auto" w="100%">
      <PageTitle title={ t('verH') }/>
      <Text color="text.secondary" mt={ -4 } mb={ 6 } fontSize="sm">
        { isTestnet ? t('verNone') : t('verP2') }
      </Text>

      { isTestnet ? (
        <ContentCard p={{ base: 4, lg: 5 }} mb={ 4 }>
          <Text fontSize={{ base: '1.6rem', lg: '1.85rem' }} fontWeight={ 700 } lineHeight="1.2">
            0 TJR
          </Text>
        </ContentCard>
      ) : (
        <ListCard mb={ 4 }>
          <TableContainerScrollable>
            <TableRoot minW="720px">
              <TableHeader>
                <TableRow>
                  <TableColumnHeader>{ t('nameL') }</TableColumnHeader>
                  <TableColumnHeader>{ t('purpose') }</TableColumnHeader>
                  <TableColumnHeader isNumeric>{ t('bal') }</TableColumnHeader>
                  <TableColumnHeader minW="150px">{ t('share') }</TableColumnHeader>
                </TableRow>
              </TableHeader>
              <TableBody>
                { VERIFIED_WALLETS.map((wallet, index) => {
                  const amount = getWalletLiveAmount(wallet, balances);
                  const pct = getWalletShare(amount, TJR_TOTAL_SUPPLY);
                  return (
                    <WalletRow
                      key={ wallet.address }
                      wallet={ wallet }
                      index={ index }
                      amount={ amount }
                      pct={ pct }
                      isAr={ isAr }
                      isAdvanced={ isAdvanced }
                      isLoading={ isLoading }
                      onOpen={ handleRow }
                    />
                  );
                }) }
              </TableBody>
            </TableRoot>
          </TableContainerScrollable>
        </ListCard>
      ) }

      { !isTestnet && (
        <Text fontSize="sm" color="text.secondary" mb={ 4 }>
          { t('onEth') }
          { ' · ' }
          { t('asOf', { d: asOf }) }
        </Text>
      ) }

      { !isTestnet && (
        <ContentCard p={{ base: 4, lg: 5 }} mb={ 4 }>
          <Flex gap={ 3 } alignItems="flex-start">
            <SpriteIcon name="status/success" boxSize={ 5 } color="green.500" mt="2px" flexShrink={ 0 }/>
            <Text fontSize="sm">{ t('verD2') }</Text>
          </Flex>
        </ContentCard>
      ) }

      { /* How to get your wallet verified — hidden for now
      <ContentCard p={{ base: 5, lg: 6 }}>
        <Heading level="3" mb={ 4 }>{ t('verHow') }</Heading>
        <Box as="ol" pl={ 5 } mb={ 5 } display="grid" gap={ 4 }>
          { ([
            [ 'v1s', 'v1p' ],
            [ 'v2s', 'v2p' ],
            [ 'v3s', 'v3p' ],
          ] as const).map(([ titleKey, bodyKey ]) => (
            <Box as="li" key={ titleKey }>
              <Text as="b" fontWeight={ 700 } display="block">{ t(titleKey) }</Text>
              <Text fontSize="sm" color="text.secondary">{ t(bodyKey) }</Text>
            </Box>
          )) }
        </Box>
        <Button colorPalette="yellow" onClick={ handleRequest }>
          { t('reqVer') }
        </Button>
      </ContentCard>
      */ }
    </Box>
  );
};

export default VerifiedWallets;
