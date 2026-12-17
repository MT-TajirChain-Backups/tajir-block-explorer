// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import { capitalize } from 'es-toolkit';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import BlockEntity from 'src/slices/block/components/entity/BlockEntity';
import getBlockTotalReward from 'src/slices/block/utils/get-block-total-reward';
import { currencyUnits } from 'src/slices/chain/units';
import getChainValidatorTitle from 'src/slices/chain/verification-type/utils/get-chain-validator-title';

import config from 'src/config';
import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import SimpleValue from 'src/shared/values/entity/SimpleValue';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { Tooltip } from 'src/toolkit/chakra/tooltip';
import { thinsp } from 'src/toolkit/utils/htmlEntities';

type Props = {
  block: schemas['Block'];
  isLoading?: boolean;
  animation?: string;
  isLast?: boolean;
};

const LatestBlocksItem = ({ block, isLoading, animation, isLast }: Props) => {
  const totalReward = getBlockTotalReward(block);
  const txnCount = block.transactions_count ?? 0;
  return (
    <Box
      display="grid"
      flex="1"
      gridTemplateColumns="32px minmax(0, 1fr) auto"
      alignItems="center"
      columnGap="12px"
      px="16px"
      py="11px"
      borderBottomWidth={ isLast ? 0 : '1px' }
      borderColor="border.divider"
      animation={ animation }
      minW={ 0 }
    >
      <Flex
        alignItems="center"
        justifyContent="center"
        boxSize="32px"
        borderRadius="8px"
        bg={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' }}
        color="text.secondary"
      >
        <SpriteIcon name="block" boxSize="14px" isLoading={ isLoading }/>
      </Flex>
      <Flex direction="column" minW={ 0 } gap="2px">
        <Flex alignItems="center" gap={ 2 } minW={ 0 }>
          <BlockEntity
            isLoading={ isLoading }
            number={ block.height }
            noIcon
            fontSize="14px"
            fontWeight={ 600 }
            minW={ 0 }
          />
          { typeof block.celo?.l1_era_finalized_epoch_number === 'number' && (
            <Tooltip content={ `Finalized epoch #${ block.celo.l1_era_finalized_epoch_number }` }>
              <SpriteIcon name="checkered_flag" boxSize={ 4 } isLoading={ isLoading } flexShrink={ 0 }/>
            </Tooltip>
          ) }
        </Flex>
        <TimeWithTooltip
          timestamp={ block.timestamp }
          enableIncrement={ !isLoading }
          timeFormat="relative"
          isLoading={ isLoading }
          color="text.secondary"
          fontSize="12.5px"
        />
      </Flex>
      <Text
        fontSize="12px"
        fontWeight={ 500 }
        color="text.secondary"
        bg={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' }}
        borderRadius="6px"
        px="8px"
        py="2px"
        whiteSpace="nowrap"
      >
        <Skeleton loading={ isLoading } as="span">
          { txnCount } { txnCount === 1 ? 'transaction' : 'transactions' }
        </Skeleton>
      </Text>
      { !config.features.rollup.isEnabled && (!config.slices.block.hiddenFields?.total_reward || !config.slices.block.hiddenFields?.miner) && (
        <Grid gridColumn="1 / -1" gridGap={ 1 } templateColumns="auto minmax(0, 1fr)" textStyle="xs" minW={ 0 } overflow="hidden">
          { !config.slices.block.hiddenFields?.total_reward && (
            <>
              <Skeleton loading={ isLoading }>Reward</Skeleton>
              <SimpleValue
                value={ totalReward }
                loading={ isLoading }
                color="text.secondary"
                endElement={ `${ thinsp }${ currencyUnits.ether }` }
              />
            </>
          ) }
          { !config.slices.block.hiddenFields?.miner && (
            <>
              <Skeleton loading={ isLoading }>{ capitalize(getChainValidatorTitle()) }</Skeleton>
              <Box minW={ 0 } overflow="hidden">
                <AddressEntity
                  address={ block.miner }
                  isLoading={ isLoading }
                  noIcon
                  truncation="constant"
                />
              </Box>
            </>
          ) }
        </Grid>
      ) }
    </Box>
  );
};

export default LatestBlocksItem;
