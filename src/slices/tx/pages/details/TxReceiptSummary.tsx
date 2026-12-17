// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text, Separator, chakra } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import { ReceiptCard } from 'src/slices/home/components/cards';
import TxEntity from 'src/slices/tx/components/entity/TxEntity';
import TxFee from 'src/slices/tx/components/TxFee';
import TxStatus from 'src/slices/tx/components/TxStatus';
import TxRevertReason from 'src/slices/tx/pages/details/info/parts/TxRevertReason';
import { saveTxReceiptImage } from 'src/slices/tx/utils/saveTxReceiptImage';

import config from 'src/config';
import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import LtrIsland from 'src/shared/i18n/LtrIsland';
import NativeCoinValue from 'src/shared/values/entity/NativeCoinValue';
import TokenValue from 'src/shared/values/entity/TokenValue';
import type { IconName } from 'src/sprite/SpriteIcon';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { toaster } from 'src/toolkit/chakra/toaster';
import { useClipboard } from 'src/toolkit/hooks/useClipboard';

function buildQaifUrl(hash?: string) {
  if (!hash) {
    return 'https://qaif.io';
  }
  const domain = config.app.host || 'tjrscan.com';
  return `https://qaif.io/?tx=${ encodeURIComponent(hash) }&ref=${ encodeURIComponent(domain) }`;
}

type TxData = schemas['TransactionResponse'];

type Props = {
  data: TxData | undefined;
  isLoading?: boolean;
};

type KvRowProps = {
  label: string;
  children: React.ReactNode;
  isLoading?: boolean;
};

const KvRow = ({ label, children, isLoading }: KvRowProps) => (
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
    <Text fontSize="sm" color="text.secondary" fontWeight={ 500 } flexShrink={ 0 }>
      { label }
    </Text>
    <Skeleton loading={ Boolean(isLoading) } maxW="100%" minW={ 0 }>
      <Box textAlign="start" maxW="100%" minW={ 0 }>
        { children }
      </Box>
    </Skeleton>
  </Flex>
);

function getPrimaryTokenTransfer(data: TxData) {
  return (data.token_transfers || []).find((tt) => {
    const total = tt.total;
    return Boolean(tt.token && total && 'value' in total && total.value && total.value !== '0');
  });
}

const stampStyles = {
  ok: {
    bg: { _light: 'green.50', _dark: 'whiteAlpha.100' },
    color: { _light: 'green.600', _dark: 'green.300' },
  },
  error: {
    bg: { _light: 'red.50', _dark: 'whiteAlpha.100' },
    color: { _light: 'red.600', _dark: 'red.300' },
  },
  pending: {
    bg: { _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' },
    color: 'text.secondary',
  },
} as const;

type ActionButtonProps = {
  children: React.ReactNode;
  icon: IconName;
  onClick?: () => void;
  href?: string;
  variant?: 'gold' | 'default';
  disabled?: boolean;
};

const ReceiptActionButton = ({ children, icon, onClick, href, variant = 'default', disabled }: ActionButtonProps) => {
  const isGold = variant === 'gold';
  let hoverStyle: { bg?: string; borderColor?: string } | undefined;
  if (!disabled) {
    hoverStyle = isGold ?
      { bg: '#E8C045', borderColor: '#E8C045' } :
      { borderColor: 'green.500' };
  }
  const commonProps = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1.5,
    px: 3,
    py: 2,
    w: '100%',
    minH: '40px',
    borderRadius: '8px',
    borderWidth: '1px',
    borderColor: isGold ? '#F3CD52' : 'border.divider',
    bg: isGold ? '#F3CD52' : { _light: '#FFFFFF', _dark: '#131415' },
    color: isGold ? 'black' : 'text.primary',
    fontSize: 'sm',
    fontWeight: 600,
    lineHeight: 1.2,
    textAlign: 'center' as const,
    cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none',
    opacity: disabled ? 0.5 : 1,
    whiteSpace: 'normal' as const,
    _hover: hoverStyle,
  };

  if (href) {
    return (
      <chakra.a href={ href } target="_blank" rel="noopener noreferrer" { ...commonProps }>
        <SpriteIcon name={ icon } boxSize={ 4 } flexShrink={ 0 }/>
        <chakra.span>{ children }</chakra.span>
      </chakra.a>
    );
  }

  return (
    <chakra.button type="button" onClick={ onClick } disabled={ disabled } { ...commonProps }>
      <SpriteIcon name={ icon } boxSize={ 4 } flexShrink={ 0 }/>
      <chakra.span>{ children }</chakra.span>
    </chakra.button>
  );
};

const AmountValue = ({ data, isLoading }: { data: TxData; isLoading?: boolean }) => {
  const primaryTokenTransfer = getPrimaryTokenTransfer(data);
  const showTokenAmount = Boolean(
    primaryTokenTransfer?.token &&
    primaryTokenTransfer.total &&
    'value' in primaryTokenTransfer.total,
  );

  if (showTokenAmount && primaryTokenTransfer?.token && primaryTokenTransfer.total && 'value' in primaryTokenTransfer.total) {
    return (
      <TokenValue
        amount={ primaryTokenTransfer.total.value }
        token={ primaryTokenTransfer.token }
        loading={ isLoading }
      />
    );
  }

  return (
    <NativeCoinValue
      amount={ data.value || '0' }
      loading={ isLoading }
      exchangeRate={ data.exchange_rate }
      historicalExchangeRate={ data.historic_exchange_rate }
    />
  );
};

function shortParty(address?: { hash?: string | null; name?: string | null } | null) {
  if (!address?.hash) {
    return '—';
  }
  if (address.name) {
    return address.name;
  }
  return `${ address.hash.slice(0, 6) }…${ address.hash.slice(-4) }`;
}

const ReceiptSentence = ({ data }: { data: TxData }) => {
  const { t } = useLocale();
  const from = shortParty(data.from);
  const to = shortParty(data.to || data.created_contract);
  const types = data.transaction_types ?? [];
  const amount = <AmountValue data={ data }/>;
  const fill = (template: string, slots: Record<string, React.ReactNode>) => template.split(/(\{[a-z0-9]+\})/i).map((part, index) => {
    const match = part.match(/^\{([a-z0-9]+)\}$/i);
    if (match && slots[match[1]] !== undefined) {
      return <React.Fragment key={ index }>{ slots[match[1]] }</React.Fragment>;
    }
    return <React.Fragment key={ index }>{ part }</React.Fragment>;
  });

  if (!data.block_number && data.status !== 'error') {
    return <>{ t('sayP') }</>;
  }
  if (data.status === 'error') {
    return <>{ t('sayF') }</>;
  }
  if (types.includes('op_stack_l1_attributes_transaction') || types.includes('op_stack_post_exec_transaction')) {
    return <>{ t('sayS') }</>;
  }
  if (types.includes('contract_creation') || data.created_contract) {
    return <>{ fill(t('sayN'), { f: from }) }</>;
  }
  if ((data.value && data.value !== '0') || getPrimaryTokenTransfer(data)) {
    return <>{ fill(t('sayT'), { v: amount, f: from, t: to }) }</>;
  }
  return <>{ fill(t('sayC'), { f: from, t: to }) }</>;
};

const TxReceiptSummary = ({ data, isLoading }: Props) => {
  const { t } = useLocale();
  const [ isSaving, setIsSaving ] = React.useState(false);

  let statusKey: 'ok' | 'error' | 'pending' = 'pending';
  if (data?.status === 'ok') {
    statusKey = 'ok';
  } else if (data?.status === 'error') {
    statusKey = 'error';
  }
  const to = data?.to ?? data?.created_contract;
  const shareUrl = data?.hash ? `${ config.app.baseUrl }/tx/${ data.hash }` : '';
  const { hasCopied, copy } = useClipboard(shareUrl);

  const handleSaveImage = React.useCallback(() => {
    if (!data?.hash || isSaving) {
      return;
    }

    setIsSaving(true);
    saveTxReceiptImage(data)
      .catch(() => {
        toaster.error({
          title: 'Could not save image',
          description: 'The receipt image could not be created in this browser.',
        });
      })
      .finally(() => {
        setIsSaving(false);
      });
  }, [ data, isSaving ]);

  return (
    <ReceiptCard mb={ 6 }>
      <Box>
        <Box px={{ base: 4, lg: 5 }} pt={{ base: 4, lg: 5 }} pb={ 4 }>
          <Flex alignItems="center" gap={ 3 } flexWrap="wrap">
            <Flex
              alignItems="center"
              justifyContent="center"
              boxSize="44px"
              borderRadius="full"
              bg={ stampStyles[statusKey].bg }
              color={ stampStyles[statusKey].color }
              flexShrink={ 0 }
            >
              <SpriteIcon
                name={ ({ ok: 'status/success', error: 'status/error', pending: 'status/pending' } as const)[statusKey] }
                boxSize={ 5 }
              />
            </Flex>
            { data && (
              <Skeleton loading={ Boolean(isLoading) }>
                <Box
                  fontSize={{ base: '1.35rem', lg: '1.6rem' }}
                  fontWeight={ 700 }
                  lineHeight="1.2"
                  letterSpacing="-0.02em"
                >
                  <AmountValue data={ data } isLoading={ isLoading }/>
                </Box>
              </Skeleton>
            ) }
            <TxStatus
              status={ data?.status ?? null }
              errorText={ data?.status === 'error' ? data.result : undefined }
              isLoading={ isLoading }
            />
            { data?.decoded_input?.method_call && (
              <Text fontFamily="mono" fontSize="sm" color="text.secondary" dir="ltr">
                { data.decoded_input.method_call }
              </Text>
            ) }
          </Flex>
          { data?.revert_reason && (
            <Box mt={ 3 }>
              <Text fontSize="sm" fontWeight={ 600 } mb={ 1 }>{ t('revertReason') }</Text>
              <TxRevertReason { ...data.revert_reason }/>
            </Box>
          ) }
          { data && (
            <Text mt={ 3 } fontSize="15px" color="text.secondary">
              <ReceiptSentence data={ data }/>
            </Text>
          ) }
        </Box>

        <Separator borderColor="border.divider"/>

        <Box px={{ base: 4, lg: 5 }} py={ 1 }>
          <KvRow label={ t('from') } isLoading={ isLoading }>
            { data?.from ? (
              <LtrIsland>
                <AddressEntity address={ data.from } truncation="none" noCopy/>
              </LtrIsland>
            ) : '—' }
          </KvRow>
          <KvRow label={ t('to') } isLoading={ isLoading }>
            { to ? (
              <LtrIsland>
                <AddressEntity address={ to } truncation="none" noCopy/>
              </LtrIsland>
            ) : '—' }
          </KvRow>
          <KvRow label={ t('when') } isLoading={ isLoading }>
            { data?.timestamp ? (
              <LtrIsland>
                <Flex as="span" alignItems="center" gap={ 1 } flexWrap="wrap">
                  <Text as="span">
                    { `${ new Date(data.timestamp).toISOString().slice(0, 16).replace('T', ' ') } UTC` }
                  </Text>
                  <Text as="span" color="text.secondary">·</Text>
                  <TimeWithTooltip timestamp={ data.timestamp } timeFormat="relative" color="text.secondary"/>
                </Flex>
              </LtrIsland>
            ) : (
              <Text color="text.secondary">{ t('pending') }</Text>
            ) }
          </KvRow>
          <KvRow label={ t('amount') } isLoading={ isLoading }>
            { data ? (
              <LtrIsland>
                <AmountValue data={ data } isLoading={ isLoading }/>
              </LtrIsland>
            ) : '—' }
          </KvRow>
          { !config.slices.tx.hiddenFields?.tx_fee && data && (
            <KvRow label={ t('fee') } isLoading={ isLoading }>
              <Flex alignItems="center" gap={ 1 } justifyContent={{ base: 'flex-start', sm: 'flex-end' }} flexWrap="wrap">
                <LtrIsland>
                  <TxFee tx={ data } accuracy={ 8 } loading={ isLoading }/>
                </LtrIsland>
                <Text as="span" fontSize="sm" color="text.secondary">
                  · { t('feePaid', { symbol: config.chain.currency.symbol || 'TJR' }) }
                </Text>
              </Flex>
            </KvRow>
          ) }
          <KvRow label={ t('txno') } isLoading={ isLoading }>
            { data?.hash ? (
              <LtrIsland>
                <TxEntity hash={ data.hash } noIcon truncation="none" fontWeight={ 500 } maxW="100%"/>
              </LtrIsland>
            ) : '—' }
          </KvRow>
        </Box>
      </Box>

      <Separator borderColor="border.divider"/>

      <Grid
        px={{ base: 4, lg: 5 }}
        py={ 3 }
        gap={ 2 }
        w="100%"
        templateColumns={{ base: '1fr', md: 'repeat(3, max-content)' }}
        justifyContent={{ md: 'start' }}
      >
        <ReceiptActionButton
          icon={ hasCopied ? 'check' : 'link' }
          variant="gold"
          onClick={ copy }
          disabled={ !shareUrl || isLoading }
        >
          { hasCopied ? t('copied') : t('copyLink') }
        </ReceiptActionButton>
        <ReceiptActionButton
          icon="files/image"
          onClick={ handleSaveImage }
          disabled={ !data?.hash || isLoading || isSaving }
        >
          { isSaving ? t('saving') : t('saveImg') }
        </ReceiptActionButton>
        <ReceiptActionButton icon="scope" href={ buildQaifUrl(data?.hash) }>
          { t('qaif') }
        </ReceiptActionButton>
      </Grid>
    </ReceiptCard>
  );
};

export default React.memo(TxReceiptSummary);
