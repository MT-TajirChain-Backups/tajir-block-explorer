// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Text } from '@chakra-ui/react';
import React from 'react';

import type { TabItemRegular } from 'src/toolkit/components/AdaptiveTabs/types';

import { ContentCard } from 'src/slices/home/components/cards';

import useIsMobile from 'src/shared/hooks/useIsMobile';
import { useLocale } from 'src/shared/i18n/LocaleProvider';

import RoutedTabs from 'src/toolkit/components/RoutedTabs/RoutedTabs';

type Props = {
  tabs: Array<TabItemRegular>;
  isLoading?: boolean;
};

const TAB_LIST_PROPS = {
  marginTop: 0,
  marginBottom: 0,
  // AdaptiveTabsList defaults to bg.primary (page gray) + tiny top padding — override for card chrome.
  bgColor: { _light: '#FFFFFF', _dark: '#131415' },
  mx: 0,
  w: '100%',
  px: { base: 4, lg: 5 },
  py: 3.5,
  columnGap: 2,
  rowGap: 2,
  flexWrap: 'wrap' as const,
  alignItems: 'center' as const,
  borderBottomWidth: '1px',
  borderColor: 'border.divider',
};

const TxAdvancedPanel = ({ tabs, isLoading }: Props) => {
  const isMobile = useIsMobile();
  const { t } = useLocale();

  return (
    <ContentCard overflow="hidden">
      <Box px={{ base: 4, lg: 5 }} pt={{ base: 4, lg: 5 }} pb={ 1 }>
        <Text fontSize="1rem" fontWeight={ 700 } letterSpacing="-0.01em" lineHeight="1.3">
          { t('techD') }
        </Text>
        <Text fontSize="13px" color="text.secondary" mt={ 1.5 } lineHeight="1.4">
          { t('techLead') }
        </Text>
      </Box>

      <Box
        css={{
          '& [data-part="content"], & [role="tabpanel"]': {
            paddingInline: isMobile ? '16px' : '20px',
            paddingBlock: '12px 20px',
          },
        }}
      >
        <RoutedTabs
          tabs={ tabs }
          isLoading={ isLoading }
          variant="solid"
          size="sm"
          listProps={ isMobile ? { ...TAB_LIST_PROPS, px: 3 } : TAB_LIST_PROPS }
        />
      </Box>
    </ContentCard>
  );
};

export default React.memo(TxAdvancedPanel);
