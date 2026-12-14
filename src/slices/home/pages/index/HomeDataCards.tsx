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
    py={ 2.5 }
    borderBottomWidth="1px"
    borderColor="border.divider"
    fontSize="sm"
    overflow="visible"
    flexWrap={{ base: 'wrap', sm: 'nowrap' }}
    _last={{ borderBottomWidth: 0 }}
  >
    <Flex as="span" alignItems="center" gap={ 1.5 } color="text.secondary" minW={ 0 } overflow="visible" flex="1">
      { label }
    </Flex>
    <Skeleton loading={ Boolean(isLoading) } flexShrink={ 0 } maxW={{ base: '100%', sm: 'none' }}>
      <Text
        as="b"
        fontWeight={ 600 }
        textAlign="end"
        whiteSpace={{ base: 'normal', sm: 'nowrap' }}
        wordBreak="break-word"
      >
        { value }
      </Text>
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
    return Number.isFinite(n) ? `${ n.toLocaleString(undefined, { maximumFractionDigits: 1 }) }s` : mdash;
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
    return `${ Number(price).toLocaleString(undefined, { maximumFractionDigits: 2 }) } Gwei`;
  };

  const gasLabel = formatGas('average');

  const txsToday = coreApiQuery.data?.transactions_today;
  const allocated = VERIFIED_WALLETS.reduce(
    (sum, wallet) => sum + getWalletLiveAmount(wallet, balances),
    0,
  );
  const rest = Math.max(0, TJR_TOTAL_SUPPLY - allocated);
  const allocPct = (allocated / TJR_TOTAL_SUPPLY) * 100;
  const restPct = (rest / TJR_TOTAL_SUPPLY) * 100;

  return (
    <>
      <Grid
        templateColumns={{ base: '1fr', lg: 'repeat(2, minmax(0, 1fr))' }}
        gap={ 4 }
      >
        <DataCard
          title="Total transactions"
          action={ (
            <Link href={ route({ pathname: '/stats' }) } fontSize="xs" fontWeight={ 600 } variant="secondary">
              Statistics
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
          <Box bg={{ _light: '#F6F7F5', _dark: 'whiteAlpha.100' }} borderRadius="lg" px={ 3.5 }>
            <InsetRow
              label="Transactions today"
              value={ formatNum(txsToday, coreApiQuery.isError) }
              isLoading={ coreApiQuery.isPlaceholderData }
            />
            <InsetRow
              label="Wallet addresses"
              value={ totalAddresses && totalAddresses.id === 'total_addresses' ?
                formatNum(totalAddresses.data, totalAddresses.isError) :
                mdash }
              isLoading={ totalAddresses?.isLoading }
            />
            <InsetRow
              label="Time to confirm"
              value={ avgSeconds }
              isLoading={ avgBlockTime?.isLoading }
            />
            { isAdvanced && (
              <>
                <InsetRow
                  label="Total blocks"
                  value={ totalBlocks && totalBlocks.id === 'total_blocks' ?
                    formatNum(totalBlocks.data, totalBlocks.isError) :
                    mdash }
                  isLoading={ totalBlocks?.isLoading }
                />
                { showVerifiedWallets && (
                  <InsetRow
                    label="Gas price"
                    value={ gasLabel }
                    isLoading={ gas?.isLoading }
                  />
                ) }
              </>
            ) }
          </Box>
        </DataCard>

        { showVerifiedWallets ? (
          <DataCard
            title={ (
              <>
                <Text as="span">{ t('supH') }</Text>
                <Hint label={ t('supI') } boxSize={ 4 }/>
              </>
            ) }
            action={ (
              <Link href={ route({ pathname: '/verified' }) } fontSize="xs" fontWeight={ 600 } variant="secondary">
                { t('verH') }
              </Link>
            ) }
            value={ (
              <Box as="span">
                { formatNum(TJR_TOTAL_SUPPLY) }
                { ' ' }
                TJR
              </Box>
            ) }
            footer={ `${ t('onEth') } · ${ t('asOf', { d: asOf }) }` }
          >
            <Box bg={{ _light: '#F6F7F5', _dark: 'whiteAlpha.100' }} borderRadius="lg" px={ 3.5 } overflow="visible">
              <InsetRow
                label={ (
                  <>
                    <Text as="span">{ t('supA') }</Text>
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
                  </>
                ) }
                value={ `${ formatNum(allocated) } TJR (${ formatNum(allocPct, false, 2) }%)` }
                isLoading={ isBalancesLoading }
              />
              <InsetRow
                label={ t('supR') }
                value={ `${ formatNum(rest) } TJR (${ formatNum(restPct, false, 2) }%)` }
                isLoading={ isBalancesLoading }
              />
            </Box>
          </DataCard>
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
                label="Gas (average)"
                value={ gasLabel }
                isLoading={ gas?.isLoading }
              />
              { isAdvanced && (
                <>
                  <InsetRow
                    label="Gas (fast)"
                    value={ formatGas('fast') }
                    isLoading={ gas?.isLoading }
                  />
                  <InsetRow
                    label="Gas (slow)"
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
