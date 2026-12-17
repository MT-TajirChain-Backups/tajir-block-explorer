// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { chakra, Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import SocketNewItemsNotice from 'src/api/socket/SocketNewItemsNotice';

import useStatsQuery from 'src/slices/chain/stats/useStatsQuery';
import { useHomeDataContext } from 'src/slices/home/contexts/home-data-context';

import config from 'src/config';
import useIsMobile from 'src/shared/hooks/useIsMobile';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import useInitialList from 'src/shared/lists/useInitialList';
import { route } from 'src/shared/router/routes';

import { Link } from 'src/toolkit/chakra/link';

import LatestBlocksDegraded from './LatestBlocksDegraded';
import LatestBlocksItem from './LatestBlocksItem';

const LatestBlocks = () => {
  const { t, isRtl } = useLocale();
  const isMobile = useIsMobile();
  // const blocksMaxCount = isMobile ? 2 : 3;
  let blocksMaxCount: number;
  if (config.features.rollup.isEnabled || config.slices.block.hiddenFields?.total_reward) {
    blocksMaxCount = isMobile ? 3 : 4;
  } else {
    blocksMaxCount = isMobile ? 2 : 3;
  }
  const { blocksQuery, blocksSocket } = useHomeDataContext();
  const initialList = useInitialList<schemas['Block']>({
    data: blocksQuery?.data ?? [],
    idFn: (block) => block.height,
    enabled: Boolean(blocksQuery && !blocksQuery.isPlaceholderData),
  });

  const statsQueryResult = useStatsQuery();

  const hasNewBlocksNotice = Boolean(blocksSocket && (blocksSocket.newBlocksCount > 0 || blocksSocket.showSocketErrorAlert));
  const newBlocksNotice = hasNewBlocksNotice && blocksQuery && (
    <SocketNewItemsNotice
      type="block"
      url={ route({ pathname: '/blocks' }) }
      num={ blocksSocket?.newBlocksCount }
      showErrorAlert={ blocksSocket?.showSocketErrorAlert }
      isLoading={ blocksQuery.isPlaceholderData }
      mb={ 2 }
      borderBottomRadius={ 0 }
    />
  );

  const content = (() => {
    if (blocksQuery?.isError) {
      return <LatestBlocksDegraded maxNum={ blocksMaxCount }/>;
    }
    if (blocksQuery?.data && blocksQuery.data.length > 0) {
      const dataToShow = blocksQuery.data.slice(0, blocksMaxCount);

      return (
        <>
          { newBlocksNotice }
          <Box overflow="hidden" minW={ 0 } flex="1" display="flex" flexDirection="column">
            { dataToShow.map(((block, index) => (
              <LatestBlocksItem
                key={ block.height + (blocksQuery.isPlaceholderData ? String(index) : '') }
                block={ block }
                isLoading={ blocksQuery.isPlaceholderData }
                animation={ initialList.getAnimationProp(block) }
                isLast={ index === dataToShow.length - 1 }
              />
            ))) }
          </Box>
          <Link
            href={ route({ pathname: '/blocks' }) }
            loading={ blocksQuery.isPlaceholderData }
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
            { t('allBl') }
          </Link>
        </>
      );
    }
    return (
      <>
        { newBlocksNotice }
        <Box textStyle="sm">No latest blocks found.</Box>
      </>
    );
  })();

  return (
    <Box width="100%" minW={ 0 } overflow="hidden" h="100%" display="flex" flexDirection="column">
      <Flex
        alignItems="center"
        justifyContent="space-between"
        columnGap={ 2 }
        minW={ 0 }
        px="16px"
        py="12px"
        borderBottomWidth="1px"
        borderColor="border.divider"
      >
        <Text as="h3" fontSize="0.98rem" fontWeight={ 600 } lineHeight="1.25" letterSpacing={ isRtl ? 0 : '-0.01em' }>{ t('latestBl') }</Text>
      </Flex>
      { statsQueryResult.data?.celo && (
        <Box whiteSpace="pre-wrap" textStyle="sm" mt={ 2 }>
          <span>Current epoch: </span>
          <chakra.span fontWeight={ 700 }>#{ statsQueryResult.data.celo.epoch_number }</chakra.span>
        </Box>
      ) }
      <Box minW={ 0 } flex="1" display="flex" flexDirection="column">
        { content }
      </Box>
    </Box>
  );
};

export default LatestBlocks;
