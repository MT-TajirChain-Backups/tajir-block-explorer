// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import { BizCard } from 'src/slices/home/components/cards';

import { useLocale } from 'src/shared/i18n/LocaleProvider';

const HomeBiz = () => {
  const { t, isRtl } = useLocale();

  const items = React.useMemo(() => ([
    { title: t('b1'), description: t('b1p') },
    { title: t('b2'), description: t('b2p') },
    { title: t('b3'), description: t('b3p') },
  ]), [ t ]);

  return (
    <Box as="section">
      <Box textAlign="start" mb="12px">
        <Text as="h2" fontSize="1.1rem" fontWeight={ 600 } lineHeight="1.25" letterSpacing={ isRtl ? 0 : '-0.01em' }>
          { t('bizH') }
        </Text>
        <Text color="text.secondary" fontSize="13.5px" mt="2px">
          { t('bizT') }
        </Text>
      </Box>
      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, minmax(0, 1fr))' }} gap="14px">
        { items.map((item) => (
          <BizCard key={ item.title } title={ item.title } description={ item.description }/>
        )) }
      </Grid>
    </Box>
  );
};

export default React.memo(HomeBiz);
