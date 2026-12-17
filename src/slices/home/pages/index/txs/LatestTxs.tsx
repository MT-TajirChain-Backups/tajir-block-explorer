// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import useApiQuery from 'src/api/hooks/useApiQuery';
import SocketNewItemsNotice from 'src/api/socket/SocketNewItemsNotice';

import { AddressHighlightProvider } from 'src/slices/address/contexts/address-highlight';
import useExplorerMode from 'src/slices/home/hooks/useExplorerMode';
import useNewTxsSocket from 'src/slices/tx/hooks/useTxsSocketTypeAll';
import { TX } from 'src/slices/tx/stubs/tx';

import config from 'src/config';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { route } from 'src/shared/router/routes';

import { Link } from 'src/toolkit/chakra/link';

import LatestTxRow from './LatestTxRow';
import LatestTxsDegraded from './LatestTxsDegraded';

const zetachainFeature = config.features.zetachain;

function isSystemTx(tx: { transaction_types?: Array<string> | null }) {
  const types = tx.transaction_types ?? [];
  return types.includes('op_stack_l1_attributes_transaction') || types.includes('op_stack_post_exec_transaction');
}

type Props = {
  hideHeader?: boolean;
  count?: number;
};

const LatestTxs = ({ hideHeader, count }: Props) => {
  const { t, isRtl } = useLocale();
  const { isAdvanced } = useExplorerMode();
  const txsCount = count ?? (isAdvanced ? 7 : 5);
  const [ hideSystem, setHideSystem ] = React.useState(false);
  const toggleHideSystem = React.useCallback(() => {
    setHideSystem((value) => !value);
  }, []);
  const listQuery = useApiQuery('core:txs', {
    queryOptions: {
      placeholderData: {
        items: Array(8).fill(TX),
        next_page_params: null,
      },
    },
  });
  const data = listQuery.data?.items;
  const isPlaceholderData = listQuery.isPlaceholderData;
  const isError = listQuery.isError;

  const { num, showErrorAlert } = useNewTxsSocket({ type: 'txs_home', isLoading: isPlaceholderData });

  if (isError) {
    return <LatestTxsDegraded maxNum={ txsCount }/>;
  }

  if (!data) {
    return <Text fontSize="sm">No latest transactions found.</Text>;
  }

  const txsUrl = route({ pathname: '/txs', query: zetachainFeature.isEnabled ? { tab: 'evm' } : undefined });
  const txs = (hideSystem ? data.filter((tx) => !isSystemTx(tx)) : data).slice(0, txsCount);

  const showNotice = Boolean(num) || showErrorAlert;

  return (
    <Box display="flex" flexDirection="column" flex="1" minH={ 0 } w="100%">
      <AddressHighlightProvider>
        { !hideHeader && (
          <Flex
            alignItems="center"
            justifyContent="space-between"
            gap={ 3 }
            px="16px"
            py="12px"
            mb={ 0 }
            borderBottomWidth="1px"
            borderColor="border.divider"
            flexWrap="wrap"
          >
            <Text as="h3" fontSize="0.98rem" fontWeight={ 600 } lineHeight="1.25" letterSpacing={ isRtl ? 0 : '-0.01em' }>{ t('latestTx') }</Text>
            { isAdvanced && (
              <Flex
                as="button"
                alignItems="center"
                gap={ 2 }
                fontSize="sm"
                fontWeight={ 600 }
                color="text.secondary"
                aria-pressed={ hideSystem }
                cursor="pointer"
                onClick={ toggleHideSystem }
              >
                <Box
                  w="36px"
                  h="21px"
                  borderRadius="full"
                  borderWidth="1px"
                  borderColor={ hideSystem ? 'green.500' : 'border.divider' }
                  bg={ hideSystem ? { _light: 'green.50', _dark: 'whiteAlpha.200' } : { _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' } }
                  position="relative"
                >
                  <Box
                    position="absolute"
                    top="2px"
                    left={ hideSystem ? '17px' : '2px' }
                    boxSize="15px"
                    borderRadius="full"
                    bg={ hideSystem ? 'green.600' : 'text.secondary' }
                  />
                </Box>
                { t('hideSys') }
              </Flex>
            ) }
          </Flex>
        ) }
        <Box display="flex" flexDirection="column" flex="1" minH={ 0 }>
          { showNotice && (
            <SocketNewItemsNotice
              borderBottomRadius={ 0 }
              url={ txsUrl }
              num={ num }
              showErrorAlert={ showErrorAlert }
              isLoading={ isPlaceholderData }
            />
          ) }
          { txs.map((tx, index) => (
            <LatestTxRow
              key={ tx.hash + (isPlaceholderData ? index : '') }
              tx={ tx }
              isLoading={ isPlaceholderData }
            />
          )) }
          <Link
            href={ txsUrl }
            data-home-more=""
            display="block"
            w="100%"
            py="11px"
            textAlign="center"
            fontWeight={ 600 }
            fontSize={ isRtl ? '13px' : '12px' }
            letterSpacing={ isRtl ? '0' : '0.06em' }
            textTransform="uppercase"
            color={{ _light: '#56625e', _dark: '#9aa3a0' }}
            bg={{ _light: '#eef0ec', _dark: '#101412' }}
            borderTopWidth="1px"
            borderColor={{ _light: 'rgba(14, 30, 25, 0.10)', _dark: 'rgba(255, 255, 255, 0.09)' }}
            _hover={{
              textDecoration: 'none',
              color: { _light: '#0a7861', _dark: '#2cbb9b' },
              bg: { _light: '#eef0ec', _dark: '#101412' },
            }}
          >
            { t('allTx') }
          </Link>
        </Box>
      </AddressHighlightProvider>
    </Box>
  );
};

export default LatestTxs;
