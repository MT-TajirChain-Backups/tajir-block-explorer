// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, type BoxProps } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';
import type { ExcludeUndefined } from 'src/shared/types/utils';

import { Skeleton } from 'src/toolkit/chakra/skeleton';

export interface Props extends Omit<BoxProps, 'container'> {
  container?: ExcludeUndefined<schemas['BlockResponse']['optimism']>['batch_data_container'];
  isLoading?: boolean;
}

function tone(container: NonNullable<Props['container']>) {
  if (container === 'in_blob4844') {
    return {
      bg: { _light: 'rgba(243, 205, 82, 0.38)', _dark: 'rgba(243, 205, 82, 0.22)' },
      color: { _light: '#5c4300', _dark: '#F3CD52' },
    };
  }
  return {
    bg: { _light: 'rgba(10, 120, 97, 0.10)', _dark: 'rgba(44, 187, 155, 0.18)' },
    color: { _light: '#0a7861', _dark: '#2cbb9b' },
  };
}

const OptimisticL2TxnBatchDA = ({ container, isLoading, ...rest }: Props) => {

  const text = (() => {
    switch (container) {
      case 'in_blob4844':
        return 'EIP-4844 blob';
      case 'in_calldata':
        return 'Calldata';
      case 'in_celestia':
        return 'Celestia blob';
      case 'in_eigenda':
        return 'EigenDA';
    }
  })();

  if (!text || !container) {
    return null;
  }

  const colors = tone(container);

  return (
    <Skeleton loading={ isLoading } display="inline-flex">
      <Box
        as="span"
        px="8px"
        py="2px"
        borderRadius="full"
        fontSize="12px"
        fontWeight={ 600 }
        lineHeight="1.4"
        whiteSpace="nowrap"
        bg={ colors.bg }
        color={ colors.color }
        { ...rest }
      >
        { text }
      </Box>
    </Skeleton>
  );
};

export default React.memo(OptimisticL2TxnBatchDA);
