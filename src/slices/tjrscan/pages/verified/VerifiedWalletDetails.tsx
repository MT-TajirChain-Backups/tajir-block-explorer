// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';

import { ContentCard } from 'src/slices/home/components/cards';
import {
  getVerifiedWalletByIndex,
  getWalletShare,
  TJR_TOTAL_SUPPLY,
} from 'src/slices/tjrscan/config/verifiedWallets';
import useVerifiedWalletBalances, {
  getWalletLiveAmount,
} from 'src/slices/tjrscan/hooks/useVerifiedWalletBalances';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Badge } from 'src/toolkit/chakra/badge';
import { Link } from 'src/toolkit/chakra/link';
import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { Hint } from 'src/toolkit/components/Hint/Hint';

type KvProps = {
  label: React.ReactNode;
  value: React.ReactNode;
};

const Kv = ({ label, value }: KvProps) => (
  <Flex
    gap={ 3 }
    py={ 3 }
    borderBottomWidth="1px"
    borderColor="border.divider"
    alignItems={{ base: 'flex-start', sm: 'center' }}
    flexDir={{ base: 'column', sm: 'row' }}
    _last={{ borderBottomWidth: 0 }}
  >
    <Flex as="span" alignItems="center" gap={ 1 } minW={{ sm: '160px' }} color="text.secondary" fontSize="sm">
      { label }
    </Flex>
    <Box flex="1" minW={ 0 } fontSize="sm" fontWeight={ 600 }>
      { value }
    </Box>
  </Flex>
);

const VerifiedWalletDetails = () => {
  const { t, locale } = useLocale();
  const router = useRouter();
  const isAr = locale === 'ar';
  const isTestnet = config.chain.isTestnet;
  const { balances, asOf, isLoading } = useVerifiedWalletBalances();
  const id = Array.isArray(router.query.id) ? router.query.id[0] : router.query.id;
  const index = Number(id);
  const wallet = Number.isFinite(index) ? getVerifiedWalletByIndex(index) : undefined;

  React.useEffect(() => {
    if (isTestnet || !wallet) {
      router.replace({ pathname: '/verified' });
    }
  }, [ isTestnet, wallet, router ]);

  if (isTestnet || !wallet) {
    return null;
  }

  const amount = getWalletLiveAmount(wallet, balances);
  const pct = getWalletShare(amount, TJR_TOTAL_SUPPLY);
  const name = isAr ? wallet.nameAr : wallet.nameEn;
  const etherscanUrl = `https://sepolia.etherscan.io/address/${ wallet.address }`;

  return (
    <Box maxW="800px" mx="auto" w="100%">
      <PageTitle
        title={ name }
        afterTitle={ (
          <Badge colorPalette="green" variant="subtle">
            <SpriteIcon name="check" boxSize={ 3.5 }/>
            { t('verName') }
          </Badge>
        ) }
      />
      <Text color="text.secondary" mt={ -4 } mb={ 6 } fontSize="sm">
        { t('verOff2') }
      </Text>

      <ContentCard p={{ base: 4, lg: 5 }} mb={ 4 }>
        <Flex alignItems="center" gap={ 1 } color="text.secondary" fontSize="sm" mb={ 1 }>
          <Text as="span">{ t('bal') }</Text>
          <Hint label={ t('balI') } boxSize={ 4 }/>
        </Flex>
        <Skeleton loading={ isLoading } w="fit-content" mb={ 1 }>
          <Text fontSize={{ base: '1.6rem', lg: '1.85rem' }} fontWeight={ 700 } lineHeight="1.2">
            { amount.toLocaleString(undefined, { maximumFractionDigits: 2 }) }
            { ' ' }
            TJR
          </Text>
        </Skeleton>
        <Text fontSize="sm" color="text.secondary" mb={ 4 }>
          { t('asOf', { d: asOf }) }
        </Text>

        <Kv
          label={ (
            <>
              <Text as="span">{ t('share') }</Text>
              <Hint label={ t('shareI') } boxSize={ 4 }/>
            </>
          ) }
          value={ (
            <Flex alignItems="center" gap={ 3 }>
              <Text as="span" fontVariantNumeric="tabular-nums">
                { pct.toLocaleString(undefined, { maximumFractionDigits: 2 }) }%
              </Text>
              <Box flex="1" h="8px" borderRadius="full" bg={{ _light: 'blackAlpha.100', _dark: 'whiteAlpha.200' }} overflow="hidden">
                <Box h="100%" w={ `${ Math.max(1, Math.min(100, pct)) }%` } bg="#F3CD52" borderRadius="full"/>
              </Box>
            </Flex>
          ) }
        />
        <Kv label={ t('purpose') } value={ isAr ? wallet.purposeAr : wallet.purposeEn }/>
        <Kv label={ t('rule') } value={ isAr ? wallet.ruleAr : wallet.ruleEn }/>
        <Kv label={ t('network') } value={ t('onEth') }/>
        <Kv
          label={ t('addrL') }
          value={ (
            <Flex alignItems="center" gap={ 2 } minW={ 0 }>
              <Text as="span" fontFamily="mono" dir="ltr" overflow="hidden" textOverflow="ellipsis">
                { wallet.address }
              </Text>
              <CopyToClipboard text={ wallet.address } boxSize={ 5 } flexShrink={ 0 }/>
            </Flex>
          ) }
        />

        <Flex mt={ 5 }>
          <Link href={ etherscanUrl } external fontWeight={ 600 }>
            { t('viewEs') }
          </Link>
        </Flex>
      </ContentCard>

      <ContentCard p={{ base: 4, lg: 5 }}>
        <Flex gap={ 3 } alignItems="flex-start">
          <SpriteIcon name="status/success" boxSize={ 5 } color="green.500" mt="2px" flexShrink={ 0 }/>
          <Text fontSize="sm">{ t('verD2') }</Text>
        </Flex>
      </ContentCard>
    </Box>
  );
};

export default VerifiedWalletDetails;
