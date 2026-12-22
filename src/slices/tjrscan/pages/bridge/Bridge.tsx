// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import { ContentCard } from 'src/slices/home/components/cards';
import { BRIDGE_URL } from 'src/slices/tjrscan/utils/bridgeUrl';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Link } from 'src/toolkit/chakra/link';

type Net = 'eth' | 'tjr';
type Asset = 'TJR' | 'ETH';

const INFO: Array<[ 'brWhat' | 'brTime' | 'brCost', 'brWhatP' | 'brTimeP' | 'brCostP' ]> = [
  [ 'brWhat', 'brWhatP' ],
  [ 'brTime', 'brTimeP' ],
  [ 'brCost', 'brCostP' ],
];

function formatAmount(value: string) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    return value;
  }
  return amount.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

const Bridge = () => {
  const { t, locale } = useLocale();
  const [ from, setFrom ] = React.useState<Net>('eth');
  const [ asset, setAsset ] = React.useState<Asset>('TJR');
  const [ amount, setAmount ] = React.useState('');
  const to: Net = from === 'eth' ? 'tjr' : 'eth';
  const parsed = Number(amount);
  const hasAmount = amount !== '' && Number.isFinite(parsed) && parsed > 0;

  // Testnet bridges ETH as WETH on Tajir Chain; mainnet keeps ETH on both sides.
  const ethOnTajir = config.chain.isTestnet ? 'WETH' : 'ETH';
  const sendSymbol = asset === 'ETH' && from === 'tjr' ? ethOnTajir : asset;
  const receiveSymbol = asset === 'ETH' && to === 'tjr' ? ethOnTajir : asset;
  const ethChipLabel = from === 'tjr' ? ethOnTajir : 'ETH';

  const netName = (net: Net) => {
    if (locale === 'ar') {
      return net === 'eth' ? 'إيثيريوم' : 'تاجر تشين';
    }
    return net === 'eth' ? 'Ethereum' : 'Tajir Chain';
  };

  const onAmount = React.useCallback((value: string) => {
    const next = value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
    setAmount(next);
  }, []);
  const onAmountChange = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    onAmount(event.target.value);
  }, [ onAmount ]);
  const pickEth = React.useCallback(() => {
    setFrom('eth');
    setAmount('');
  }, []);
  const pickTjr = React.useCallback(() => {
    setFrom('tjr');
    setAmount('');
  }, []);
  const pickTjrAsset = React.useCallback(() => {
    setAsset('TJR');
    setAmount('');
  }, []);
  const pickEthAsset = React.useCallback(() => {
    setAsset('ETH');
    setAmount('');
  }, []);

  return (
    <Box maxW="1200px" mx="auto" w="100%">
      <Text as="h1" fontSize="1.45rem" fontWeight={ 600 } lineHeight="1.25">{ t('d3') }</Text>
      <Text mt="6px" mb="16px" fontSize="14px" color={{ _light: '#56625e', _dark: '#9aa3a0' }}>{ t('brP') }</Text>
      <Grid templateColumns={{ base: '1fr', lg: 'minmax(0, 560px) minmax(0, 1fr)' }} gap="14px" alignItems="start">
        <ContentCard p="18px" display="grid" gap="12px">
          <Flex alignItems="center" gap="10px" fontSize="1rem" fontWeight={ 600 } lineHeight="1.3">
            <Flex
              boxSize="28px"
              borderRadius="full"
              bg="#F3CD52"
              color="#1a1503"
              alignItems="center"
              justifyContent="center"
              fontSize="13px"
              fontWeight={ 700 }
              flexShrink={ 0 }
            >
              1
            </Flex>
            { t('brQ1') }
          </Flex>
          <Grid templateColumns={{ base: '1fr', sm: '1fr 1fr' }} gap="14px">
            { ([ 'eth', 'tjr' ] as const).map((net) => (
              <Flex
                key={ net }
                as="button"
                alignItems="center"
                justifyContent="center"
                gap="10px"
                p="13px"
                borderRadius="10px"
                borderWidth="1.5px"
                borderColor={ from === net ? '#C9A227' : 'border.divider' }
                bg={ from === net ? 'rgba(243, 205, 82, 0.16)' : { _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' } }
                fontSize="14px"
                fontWeight={ 500 }
                lineHeight="1.3"
                onClick={ net === 'eth' ? pickEth : pickTjr }
              >
                <Box
                  boxSize="26px"
                  borderRadius="full"
                  flexShrink={ 0 }
                  bg={ net === 'eth' ?
                    'linear-gradient(135deg,#8a92b2,#454a75)' :
                    'linear-gradient(135deg,#ffe58a,#c8931a)' }
                />
                { net === 'eth' ? t('brOnE') : t('brOnT') }
              </Flex>
            )) }
          </Grid>
          <Flex alignItems="center" justifyContent="center" gap="8px" fontSize="14.5px" color="text.secondary">
            <SpriteIcon name="arrows/east" boxSize="14px"/>
            { t('brGo', { n: netName(to) }) }
          </Flex>

          <Flex alignItems="center" gap="10px" fontSize="1rem" fontWeight={ 600 } lineHeight="1.3" mt="6px">
            <Flex
              boxSize="28px"
              borderRadius="full"
              bg="#F3CD52"
              color="#1a1503"
              alignItems="center"
              justifyContent="center"
              fontSize="13px"
              fontWeight={ 700 }
              flexShrink={ 0 }
            >
              2
            </Flex>
            { t('brQ2') }
          </Flex>
          <Flex
            alignItems="center"
            gap="10px"
            borderWidth="1px"
            borderColor="border.divider"
            borderRadius="10px"
            px="16px"
            py="14px"
            bg={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' }}
          >
            <input
              value={ amount }
              inputMode="decimal"
              placeholder="0"
              aria-label={ t('brAmt') }
              dir="ltr"
              onChange={ onAmountChange }
              style={{
                flex: 1,
                minWidth: 0,
                background: 'transparent',
                border: 0,
                outline: 'none',
                fontWeight: 600,
                fontSize: '1.4rem',
                color: 'inherit',
              }}
            />
            <Flex gap="8px" flexShrink={ 0 }>
              { ([ 'TJR', 'ETH' ] as const).map((item) => (
                <Box
                  key={ item }
                  as="button"
                  px="12px"
                  py="5px"
                  borderRadius="8px"
                  fontSize="13px"
                  fontWeight={ 500 }
                  lineHeight="1.3"
                  bg={ asset === item ? '#F3CD52' : 'transparent' }
                  color={ asset === item ? '#1a1503' : { _light: '#0c1412', _dark: '#e7eeeb' } }
                  borderWidth="1px"
                  borderColor={ asset === item ? '#F3CD52' : 'border.divider' }
                  onClick={ item === 'TJR' ? pickTjrAsset : pickEthAsset }
                >
                  { item === 'ETH' ? ethChipLabel : item }
                </Box>
              )) }
            </Flex>
          </Flex>

          <Flex alignItems="center" gap="10px" fontSize="1rem" fontWeight={ 600 } lineHeight="1.3" mt="6px">
            <Flex
              boxSize="28px"
              borderRadius="full"
              bg="#F3CD52"
              color="#1a1503"
              alignItems="center"
              justifyContent="center"
              fontSize="13px"
              fontWeight={ 700 }
              flexShrink={ 0 }
            >
              3
            </Flex>
            { t('brQ3') }
          </Flex>
          <Text
            textAlign="center"
            borderRadius="10px"
            px="16px"
            py="14px"
            fontSize="14px"
            bg={{ _light: '#eef0ec', _dark: '#101412' }}
          >
            { hasAmount ? t('brSum', {
              a: `${ formatAmount(amount) } ${ sendSymbol }`,
              b: `${ formatAmount(amount) } ${ receiveSymbol }`,
              f: netName(from),
              t: netName(to),
            }) : t('brSum0') }
          </Text>
          <Link
            href={ BRIDGE_URL }
            external
            noIcon
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap="8px"
            py="9px"
            px="16px"
            borderRadius="8px"
            bg="#F3CD52"
            color="#1a1503"
            fontSize="14px"
            fontWeight={ 600 }
            lineHeight="1.3"
            _hover={{ bg: '#E8C045', textDecoration: 'none' }}
          >
            <SpriteIcon name="swap" boxSize="16px"/>
            { t('brCont') }
          </Link>
          <Text textAlign="center" fontSize="13.5px" color="text.secondary">{ t('brContN') }</Text>
        </ContentCard>

        <Grid gap="14px">
          { INFO.map(([ title, body ]) => (
            <ContentCard key={ title } p="16px">
              <Text fontWeight={ 600 } fontSize="0.98rem" lineHeight="1.3">{ t(title) }</Text>
              <Text mt="4px" fontSize="13px" color="text.secondary">{ t(body) }</Text>
            </ContentCard>
          )) }
        </Grid>
      </Grid>
    </Box>
  );
};

export default Bridge;
