// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import { BizCard } from 'src/slices/home/components/cards';

import { useLocale } from 'src/shared/i18n/LocaleProvider';

const HomeBiz = () => {
  const { t } = useLocale();

  const items = React.useMemo(() => ([
    { title: t('b1'), description: t('b1p') },
    { title: t('b2'), description: t('b2p') },
    { title: t('b3'), description: t('b3p') },
  ]), [ t ]);

  return (
    <Box as="section">
      <Box textAlign="center" mb={ 5 }>
        <Text as="h2" fontSize={{ base: 'xl', lg: '2xl' }} fontWeight={ 700 }>
          { t('bizH') }
        </Text>
        <Text color="text.secondary" mt={ 1 }>
          { t('bizT') }
        </Text>
      </Box>
      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, minmax(0, 1fr))' }} gap={ 4 }>
        { items.map((item) => (
          <BizCard key={ item.title } title={ item.title } description={ item.description }/>
        )) }
      </Grid>
    </Box>
  );
};

export default React.memo(HomeBiz);
