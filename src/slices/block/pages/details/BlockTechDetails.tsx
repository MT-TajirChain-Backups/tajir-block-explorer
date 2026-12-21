// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import { capitalize } from 'es-toolkit';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import getChainValidatorTitle from 'src/slices/chain/verification-type/utils/get-chain-validator-title';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import LtrIsland from 'src/shared/i18n/LtrIsland';
import { route } from 'src/shared/router/routes';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Link } from 'src/toolkit/chakra/link';
import { Skeleton } from 'src/toolkit/chakra/skeleton';

type Props = {
  data: schemas['BlockResponse'] | undefined;
  isLoading?: boolean;
};

const Row = ({ label, children, isLoading }: { label: string; children: React.ReactNode; isLoading?: boolean }) => (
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
    <Text fontSize="sm" color="text.secondary" fontWeight={ 500 } whiteSpace="nowrap" flexShrink={ 0 }>
      { label }
    </Text>
    <Skeleton loading={ Boolean(isLoading) } minW={ 0 } maxW="100%">
      <Box minW={ 0 } maxW="100%" fontSize="14px" fontWeight={ 400 }>{ children }</Box>
    </Skeleton>
  </Flex>
);

const BlockTechDetails = ({ data, isLoading }: Props) => {
  const { t } = useLocale();

  if (!data) {
    return null;
  }

  const gasUsed = data.gas_used ? Number(data.gas_used) : null;
  const gasLimit = data.gas_limit ? Number(data.gas_limit) : null;
  const usage = data.gas_used_percentage;
  const showMiner = !config.slices.block.hiddenFields?.miner && Boolean(data.miner);

  return (
    <Box>
      { data.hash && (
        <Row label={ t('blkHash') } isLoading={ isLoading }>
          <LtrIsland>
            <Flex alignItems="center" gap={ 2 } minW={ 0 } maxW="100%">
              <Text
                as="span"
                fontFamily="mono"
                fontWeight={ 400 }
                fontSize="13.5px"
                overflow="hidden"
                textOverflow="ellipsis"
                whiteSpace="nowrap"
              >
                { data.hash }
              </Text>
              <CopyToClipboard text={ data.hash } isLoading={ isLoading }/>
            </Flex>
          </LtrIsland>
        </Row>
      ) }

      { data.parent_hash && (
        <Row label={ t('parentHash') } isLoading={ isLoading }>
          <LtrIsland>
            <Link
              href={ route({ pathname: '/block/[height_or_hash]', query: { height_or_hash: data.parent_hash } }) }
              fontFamily="mono"
              fontWeight={ 400 }
              fontSize="13.5px"
              overflow="hidden"
              textOverflow="ellipsis"
              whiteSpace="nowrap"
              display="block"
              maxW="100%"
            >
              { data.parent_hash }
            </Link>
          </LtrIsland>
        </Row>
      ) }

      { showMiner && data.miner && (
        <Row label={ capitalize(getChainValidatorTitle()) } isLoading={ isLoading }>
          <LtrIsland>
            <AddressEntity address={ data.miner } truncation="constant"/>
          </LtrIsland>
        </Row>
      ) }

      <Row label={ t('gasUsed') } isLoading={ isLoading }>
        { gasUsed === null ? '—' : (
          <Text as="span" fontVariantNumeric="tabular-nums">
            { gasUsed.toLocaleString() }
            { usage !== undefined && usage !== null && (
              <Text as="span" color="text.secondary" ms={ 1 }>
                ({ Number(usage).toLocaleString(undefined, { maximumFractionDigits: 2 }) }%)
              </Text>
            ) }
          </Text>
        ) }
      </Row>

      <Row label={ t('gasLimit') } isLoading={ isLoading }>
        { gasLimit === null ? '—' : (
          <Text as="span" fontVariantNumeric="tabular-nums">
            { gasLimit.toLocaleString() }
          </Text>
        ) }
      </Row>

      { data.size !== undefined && data.size !== null && (
        <Row label={ t('blkSize') } isLoading={ isLoading }>
          <Text as="span" fontVariantNumeric="tabular-nums">
            { Number(data.size).toLocaleString() }
            <Text as="span" color="text.secondary" ms={ 1 }>bytes</Text>
          </Text>
        </Row>
      ) }
    </Box>
  );
};

export default React.memo(BlockTechDetails);
