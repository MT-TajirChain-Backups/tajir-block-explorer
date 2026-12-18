// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import { ContentCard } from 'src/slices/home/components/cards';
import TxRevertReason from 'src/slices/tx/pages/details/info/parts/TxRevertReason';

import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { route } from 'src/shared/router/routes';
import NativeCoinValue from 'src/shared/values/entity/NativeCoinValue';

import { Link } from 'src/toolkit/chakra/link';

type TxShape = {
  block_number?: number | null;
  confirmations?: number | null;
  method?: string | null;
  decoded_input?: { method_call?: string | null } | null;
  nonce?: number | null;
  gas_used?: string | null;
  gas_price?: string | null;
  l1_fee?: string | null;
  raw_input?: string | null;
  revert_reason?: React.ComponentProps<typeof TxRevertReason> | null;
};

type Props = {
  data: TxShape | undefined;
  isLoading?: boolean;
};

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <Flex
    justifyContent="space-between"
    alignItems={{ base: 'flex-start', sm: 'center' }}
    gap={ 3 }
    py={ 3 }
    borderBottomWidth="1px"
    borderColor="border.divider"
    flexDir={{ base: 'column', sm: 'row' }}
    _last={{ borderBottomWidth: 0 }}
  >
    <Text fontSize="sm" color="text.secondary" fontWeight={ 500 } whiteSpace="nowrap" flexShrink={ 0 }>{ label }</Text>
    <Box minW={ 0 } maxW="100%" fontWeight={ 600 }>{ children }</Box>
  </Flex>
);

const TxTechDetails = ({ data }: Props) => {
  const { t } = useLocale();
  if (!data) {
    return null;
  }
  const method = data.decoded_input?.method_call || data.method || '—';
  const gasGwei = data.gas_price ? Number(data.gas_price) / 1e9 : null;

  return (
    <ContentCard px={{ base: 4, lg: 5 }} py={ 2 } mb={ 6 }>
      <Text as="h3" fontSize="0.98rem" fontWeight={ 600 } pt={ 3 } pb={ 1 }>{ t('techD') }</Text>
      { data.block_number !== null && data.block_number !== undefined && (
        <Row label={ t('techBlock') }>
          <Link href={ route({ pathname: '/block/[height_or_hash]', query: { height_or_hash: String(data.block_number) } }) }>
            { data.block_number }
          </Link>
        </Row>
      ) }
      <Row label={ t('conf') }>{ Number(data.confirmations || 0).toLocaleString() }</Row>
      <Row label={ t('methodL') }><Text as="span" fontFamily="mono" fontWeight={ 500 }>{ method }</Text></Row>
      <Row label={ t('nonceL') }>{ Number(data.nonce || 0).toLocaleString() }</Row>
      <Row label={ t('gasUsed') }>{ data.gas_used ? Number(data.gas_used).toLocaleString() : '—' }</Row>
      <Row label={ t('gasPrice') }>
        { gasGwei === null || Number.isNaN(gasGwei) ? '—' : `${ gasGwei.toLocaleString(undefined, { maximumFractionDigits: 4 }) } Gwei` }
      </Row>
      { data.l1_fee && (
        <Row label={ t('l1fee') }>
          <NativeCoinValue amount={ data.l1_fee } accuracy={ 8 }/>
        </Row>
      ) }
      { data.revert_reason && (
        <Row label={ t('revertReason') }>
          <TxRevertReason { ...data.revert_reason }/>
        </Row>
      ) }
      <Row label={ t('rawIn') }>
        <Box
          as="pre"
          fontFamily="mono"
          fontSize="12px"
          fontWeight={ 400 }
          whiteSpace="pre-wrap"
          wordBreak="break-all"
          maxH="160px"
          overflow="auto"
          m={ 0 }
        >
          { data.raw_input || '0x' }
        </Box>
      </Row>
    </ContentCard>
  );
};

export default TxTechDetails;
