// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import { DataCard } from 'src/slices/home/components/cards';
import {
  TJR_TOTAL_SUPPLY,
  TRANSPARENCY_URL,
  VERIFIED_WALLETS,
} from 'src/slices/tjrscan/config/verifiedWallets';
import useVerifiedWalletBalances, {
  getWalletLiveAmount,
} from 'src/slices/tjrscan/hooks/useVerifiedWalletBalances';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { route } from 'src/shared/router/routes';
import NativeCoinValue from 'src/shared/values/entity/NativeCoinValue';
import SpriteIcon from 'src/sprite/SpriteIcon';

import {
  DialogCloseTrigger,
  DialogContent,
  DialogRoot,
  DialogTitle,
} from 'src/toolkit/chakra/dialog';
import { Link } from 'src/toolkit/chakra/link';
import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { Hint } from 'src/toolkit/components/Hint/Hint';
import { useDisclosure } from 'src/toolkit/hooks/useDisclosure';
import { mdash } from 'src/toolkit/utils/htmlEntities';

import useStatsHome from './stats/useStatsHome';
import { getStatsHomeDataItem } from './stats/utils';

type InsetRowProps = {
  label: React.ReactNode;
  value: React.ReactNode;
  isLoading?: boolean;
};

const InsetRow = ({ label, value, isLoading }: InsetRowProps) => (
  <Flex
    justifyContent="space-between"
    alignItems={{ base: 'flex-start', sm: 'center' }}
    gap={ 3 }
    py="10px"
    borderBottomWidth="1px"
    borderColor="border.divider"
    fontSize="13.5px"
    overflow="visible"
    flexWrap={{ base: 'wrap', sm: 'nowrap' }}
    _last={{ borderBottomWidth: 0 }}
  >
    <Flex as="span" alignItems="center" gap={ 1.5 } color="text.secondary" minW={ 0 } overflow="visible" flex="1">
      { label }
    </Flex>
    <Skeleton loading={ Boolean(isLoading) } flexShrink={ 0 } maxW={{ base: '100%', sm: 'none' }}>
      <Box
        fontWeight={ 600 }
        textAlign="end"
        whiteSpace={{ base: 'normal', sm: 'nowrap' }}
        wordBreak="break-word"
      >
        { value }
      </Box>
    </Skeleton>
  </Flex>
);

type Props = {
  isAdvanced: boolean;
};

const formatNum = (value: string | number | null | undefined, error?: boolean, digits = 0) => {
  if (error) {
    return mdash;
  }
  if (value === null || value === undefined || value === '') {
    return mdash;
  }
  const n = Number(value);
  return Number.isFinite(n) ? n.toLocaleString(undefined, { maximumFractionDigits: digits }) : String(value);
};

const HomeDataCards = ({ isAdvanced }: Props) => {
  const { t } = useLocale();
  const { open, onOpen, onOpenChange } = useDisclosure();
  const { coreApiQuery, statsApiQuery } = useStatsHome();
  const showVerifiedWallets = config.features.verifiedWallets.isEnabled;
  const { balances, asOf, isLoading: isBalancesLoading } = useVerifiedWalletBalances();

  const totalTxs = getStatsHomeDataItem('total_transactions', coreApiQuery, statsApiQuery);
  const totalBlocks = getStatsHomeDataItem('total_blocks', coreApiQuery, statsApiQuery);
  const avgBlockTime = getStatsHomeDataItem('average_block_time', coreApiQuery, statsApiQuery);
  const totalAddresses = getStatsHomeDataItem('total_addresses', coreApiQuery, statsApiQuery);
  const gas = getStatsHomeDataItem('gas_prices', coreApiQuery, statsApiQuery);

  const avgSeconds = (() => {
    if (!avgBlockTime || avgBlockTime.id !== 'average_block_time' || avgBlockTime.isError || avgBlockTime.data === null || avgBlockTime.data === undefined) {
      return mdash;
    }
    const n = Number(avgBlockTime.data);
    if (!Number.isFinite(n)) {
      return mdash;
    }
    const label = `${ n.toLocaleString(undefined, { maximumFractionDigits: 1 }) } ${ t('uS') }`;
    return <Box as="span" dir="ltr" display="inline-block">{ label }</Box>;
  })();

  const formatGas = (tier: 'slow' | 'average' | 'fast') => {
    if (!gas || gas.id !== 'gas_prices' || gas.isError) {
      return mdash;
    }
    const entry = gas.data?.gas_prices?.[tier];
    if (entry === null || entry === undefined) {
      return mdash;
    }
    const price = typeof entry === 'number' ? entry : entry.price;
    if (price === null || price === undefined) {
      return mdash;
    }
    const label = `${ Number(price).toLocaleString(undefined, { maximumFractionDigits: 2 }) } ${ t('uG') }`;
    return (
      <Box as="span" dir="ltr" display="inline-block">
        { label }
      </Box>
    );
  };

  const gasLabel = formatGas('average');

  const feeWei = (() => {
    if (!gas || gas.id !== 'gas_prices' || gas.isError) {
      return null;
    }
    const entry = gas.data?.gas_prices?.average;
    const price = typeof entry === 'number' ? entry : entry?.price;
    if (price === null || price === undefined) {
      return null;
    }
    const gwei = Number(price);
    if (!Number.isFinite(gwei)) {
      return null;
    }
    return (BigInt(Math.round(gwei * 1e9)) * BigInt(21000)).toString();
  })();

  const txsToday = coreApiQuery.data?.transactions_today;
  const isTestnet = config.chain.isTestnet;
  const coin = isTestnet ? (config.chain.currency.symbol || 'tTJR') : 'TJR';
  const supply = isTestnet ? 0 : TJR_TOTAL_SUPPLY;
  const allocated = isTestnet ? 0 : VERIFIED_WALLETS.reduce(
    (sum, wallet) => sum + getWalletLiveAmount(wallet, balances),
    0,
  );
  const rest = isTestnet ? 0 : Math.max(0, supply - allocated);
  const allocPct = supply ? (allocated / supply) * 100 : 0;
  const restPct = supply ? (rest / supply) * 100 : 0;

  return (
    <>
      <Grid
        templateColumns={{ base: '1fr', lg: 'repeat(2, minmax(0, 1fr))' }}
        gap="14px"
      >
        <DataCard
          title={ t('sTot') }
          action={ (
            <Link href={ route({ pathname: '/stats' }) } fontSize="xs" fontWeight={ 600 } variant="secondary">
              { t('stats') }
            </Link>
          ) }
          value={ (
            <Skeleton loading={ Boolean(totalTxs?.isLoading) }>
              <Box as="span">
                { totalTxs && totalTxs.id === 'total_transactions' ?
                  formatNum(totalTxs.data, totalTxs.isError) :
                  mdash }
              </Box>
            </Skeleton>
          ) }
        >
          <Box
            bg={{ _light: '#eef0ec', _dark: 'whiteAlpha.100' }}
            borderRadius="10px"
            px="14px"
            display="grid"
            gridTemplateColumns={{ base: '1fr', sm: '1fr 1fr' }}
            columnGap={ 6 }
            css={{
              '@media (min-width: 480px)': {
                '& > *:nth-last-child(-n+2)': { borderBottomWidth: 0 },
              },
            }}
          >
            <InsetRow
              label={ t('n1') }
              value={ formatNum(txsToday, coreApiQuery.isError) }
              isLoading={ coreApiQuery.isPlaceholderData }
            />
            <InsetRow
              label={ t('confirmTime') }
              value={ avgSeconds }
              isLoading={ avgBlockTime?.isLoading }
            />
            <InsetRow
              label={ t('sWal') }
              value={ totalAddresses && totalAddresses.id === 'total_addresses' ?
                formatNum(totalAddresses.data, totalAddresses.isError) :
                mdash }
              isLoading={ totalAddresses?.isLoading }
            />
            <InsetRow
              label={ t('n3') }
              value={ feeWei ? <NativeCoinValue amount={ feeWei } accuracy={ 6 }/> : mdash }
              isLoading={ gas?.isLoading }
            />
            { isAdvanced && (
              <>
                <InsetRow
                  label={ t('sBl') }
                  value={ totalBlocks && totalBlocks.id === 'total_blocks' ?
                    formatNum(totalBlocks.data, totalBlocks.isError) :
                    mdash }
                  isLoading={ totalBlocks?.isLoading }
                />
                { showVerifiedWallets && (
                  <InsetRow
                    label={ t('sGas') }
                    value={ gasLabel }
                    isLoading={ gas?.isLoading }
                  />
                ) }
              </>
            ) }
          </Box>
        </DataCard>

        { showVerifiedWallets ? (
          <Box order={ -1 } h="100%">
            <DataCard
              title={ (
                <>
                  <Text as="span">{ isTestnet ? t('supH').replace('TJR', coin) : t('supH') }</Text>
                  { !isTestnet && <Hint label={ t('supI') } boxSize={ 4 }/> }
                </>
              ) }
              action={ !isTestnet ? (
                <Link href={ route({ pathname: '/verified' }) } fontSize="xs" fontWeight={ 600 } variant="secondary">
                  { t('verH') }
                </Link>
              ) : undefined }
              value={ (
                <Box as="span">
                  { formatNum(supply) }
                  { ' ' }
                  { coin }
                </Box>
              ) }
              footer={ isTestnet ? undefined : `${ t('onEth') } · ${ t('asOf', { d: asOf }) }` }
            >
              <Box bg={{ _light: '#F6F7F5', _dark: 'whiteAlpha.100' }} borderRadius="lg" px={ 3.5 } overflow="visible">
                <InsetRow
                  label={ (
                    <>
                      <Text as="span">{ t('supA') }</Text>
                      { !isTestnet && (
                        <Box
                          as="button"
                          display="inline-grid"
                          placeItems="center"
                          boxSize="18px"
                          borderRadius="full"
                          borderWidth="1px"
                          borderColor="border.divider"
                          color="text.secondary"
                          fontFamily="mono"
                          fontSize="11px"
                          fontWeight={ 600 }
                          lineHeight="1"
                          flexShrink={ 0 }
                          position="relative"
                          bg="transparent"
                          cursor="pointer"
                          _hover={{ borderColor: 'text.secondary' }}
                          _before={{
                            content: '""',
                            position: 'absolute',
                            inset: '-9px',
                          }}
                          onClick={ onOpen }
                          aria-label={ t('info') }
                        >
                          i
                        </Box>
                      ) }
                    </>
                  ) }
                  value={ `${ formatNum(allocated) } ${ coin } (${ formatNum(allocPct, false, 2) }%)` }
                  isLoading={ isBalancesLoading }
                />
                <InsetRow
                  label={ t('supR') }
                  value={ `${ formatNum(rest) } ${ coin } (${ formatNum(restPct, false, 2) }%)` }
                  isLoading={ isBalancesLoading }
                />
              </Box>
            </DataCard>
          </Box>
        ) : (
          <DataCard
            title={ (
              <>
                <Text as="span">{ t('netStatsH') }</Text>
                <Hint label={ t('netStatsI') } boxSize={ 4 }/>
              </>
            ) }
            action={ (
              <Link href={ route({ pathname: '/blocks' }) } fontSize="xs" fontWeight={ 600 } variant="secondary">
                { t('blocks') }
              </Link>
            ) }
            value={ (
              <Skeleton loading={ Boolean(totalBlocks?.isLoading) }>
                <Box as="span">
                  { totalBlocks && totalBlocks.id === 'total_blocks' ?
                    formatNum(totalBlocks.data, totalBlocks.isError) :
                    mdash }
                </Box>
              </Skeleton>
            ) }
          >
            <Box bg={{ _light: '#F6F7F5', _dark: 'whiteAlpha.100' }} borderRadius="lg" px={ 3.5 }>
              <InsetRow
                label={ t('gasAvg') }
                value={ gasLabel }
                isLoading={ gas?.isLoading }
              />
              { isAdvanced && (
                <>
                  <InsetRow
                    label={ t('gasFast') }
                    value={ formatGas('fast') }
                    isLoading={ gas?.isLoading }
                  />
                  <InsetRow
                    label={ t('gasSlow') }
                    value={ formatGas('slow') }
                    isLoading={ gas?.isLoading }
                  />
                </>
              ) }
            </Box>
          </DataCard>
        ) }
      </Grid>

      { showVerifiedWallets && (
        <DialogRoot open={ open } onOpenChange={ onOpenChange } size="md" placement="center">
          <DialogContent
            maxW="520px"
            w="100%"
            p={ 6 }
            borderRadius="14px"
            display="grid"
            gap={ 4 }
            position="relative"
          >
            <DialogCloseTrigger
              position="absolute"
              top={ 4 }
              insetEnd={ 4 }
              boxSize="34px"
              borderRadius="full"
              bg={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' }}
            />
            <DialogTitle
              fontSize="1.15rem"
              fontWeight={ 700 }
              pe="44px"
              m={ 0 }
              whiteSpace="normal"
              overflow="visible"
              textOverflow="unset"
              lineHeight="1.35"
            >
              { t('supA') }
            </DialogTitle>
            <Text fontSize="14.5px" color="text.secondary" lineHeight="1.55">
              { t('allocI') }
            </Text>
            <Box>
              <Link
                href={ TRANSPARENCY_URL }
                external
                noIcon
                display="flex"
                w="100%"
                alignItems="center"
                justifyContent="center"
                gap={ 2 }
                px={ 5 }
                py={ 3 }
                borderRadius="8px"
                fontWeight={ 600 }
                fontSize="sm"
                bg="#F3CD52"
                color="#0B1A14"
                textDecoration="none"
                transition="background-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease"
                _hover={{
                  bg: '#E8C043',
                  color: '#0B1A14',
                  textDecoration: 'none',
                  boxShadow: '0 2px 8px rgba(14, 30, 25, 0.12)',
                }}
                _active={{
                  bg: '#DDB63A',
                  transform: 'translateY(1px)',
                }}
              >
                <SpriteIcon name="link" boxSize={ 4 } color="currentColor"/>
                { t('allocL') }
              </Link>
            </Box>
          </DialogContent>
        </DialogRoot>
      ) }
    </>
  );
};

export default React.memo(HomeDataCards);
