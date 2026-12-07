// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import { getL1AddressExplorerUrl, getL1TxExplorerUrl } from 'src/features/l1-holders/api/l1Blockscout';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import TxEntity from 'src/slices/tx/components/entity/TxEntity';

import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import AssetValue from 'src/shared/values/entity/AssetValue';

import { Badge } from 'src/toolkit/chakra/badge';
import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { TableBody, TableCell, TableColumnHeader, TableHeaderSticky, TableRoot, TableRow } from 'src/toolkit/chakra/table';

type Props = {
  items: Array<schemas['TokenTransfer']>;
  isLoading?: boolean;
};

const L1TokenTransfers = ({ items, isLoading }: Props) => {
  return (
    <TableRoot minW="1000px">
      <TableHeaderSticky top={ 0 }>
        <TableRow>
          <TableColumnHeader>Txn hash</TableColumnHeader>
          <TableColumnHeader>Method</TableColumnHeader>
          <TableColumnHeader>From</TableColumnHeader>
          <TableColumnHeader>To</TableColumnHeader>
          <TableColumnHeader isNumeric>Amount</TableColumnHeader>
        </TableRow>
      </TableHeaderSticky>
      <TableBody>
        { items.map((item, index) => {
          const txHref = item.transaction_hash ? getL1TxExplorerUrl(item.transaction_hash) : undefined;
          const fromHref = getL1AddressExplorerUrl(item.from.hash);
          const toHref = item.to ? getL1AddressExplorerUrl(item.to.hash) : undefined;
          const amount = item.total && 'value' in item.total ? item.total.value : null;

          return (
            <TableRow key={ (item.transaction_hash || '') + index } alignItems="top">
              <TableCell>
                <Flex flexDirection="column" alignItems="flex-start" mt="5px" rowGap={ 3 }>
                  { item.transaction_hash ? (
                    <TxEntity
                      hash={ item.transaction_hash }
                      isLoading={ isLoading }
                      href={ txHref }
                      link={{ external: true }}
                      fontWeight={ 600 }
                      noIcon
                      truncation="constant_long"
                    />
                  ) : <Skeleton loading={ isLoading }>-</Skeleton> }
                  <TimeWithTooltip
                    timestamp={ item.timestamp }
                    enableIncrement
                    isLoading={ isLoading }
                    display="inline-block"
                    color="text.secondary"
                    fontWeight="400"
                  />
                </Flex>
              </TableCell>
              <TableCell>
                { item.method ? (
                  <Box my="3px">
                    <Badge loading={ isLoading } truncated>{ item.method }</Badge>
                  </Box>
                ) : null }
              </TableCell>
              <TableCell>
                <AddressEntity
                  address={ item.from }
                  isLoading={ isLoading }
                  href={ fromHref }
                  link={{ external: true }}
                  truncation="constant"
                  mt="5px"
                />
              </TableCell>
              <TableCell>
                { item.to ? (
                  <AddressEntity
                    address={ item.to }
                    isLoading={ isLoading }
                    href={ toHref }
                    link={{ external: true }}
                    truncation="constant"
                    mt="5px"
                  />
                ) : '-' }
              </TableCell>
              <TableCell isNumeric>
                { amount && item.token ? (
                  <AssetValue
                    amount={ amount }
                    decimals={ item.token.decimals ?? '0' }
                    asset={ item.token.symbol ?? undefined }
                    loading={ isLoading }
                    mt="5px"
                  />
                ) : '-' }
              </TableCell>
            </TableRow>
          );
        }) }
      </TableBody>
    </TableRoot>
  );
};

export default React.memo(L1TokenTransfers);
