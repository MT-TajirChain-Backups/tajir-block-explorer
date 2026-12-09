// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import { TaskCard } from 'src/slices/home/components/cards';

import useAddChainClick from 'src/features/web3-wallet/hooks/useAddChainClick';
import useProvider from 'src/features/web3-wallet/hooks/useProvider';

import { useLocale } from 'src/shared/i18n/LocaleProvider';

import { toaster } from 'src/toolkit/chakra/toaster';

function focusHeroSearch(t: (key: 'ph') => string) {
  const input = document.querySelector<HTMLInputElement>('#hero-search input, #hero-search [type="search"]');
  if (input) {
    input.focus();
    input.scrollIntoView({ block: 'center', behavior: 'smooth' });
    return;
  }
  toaster.create({
    title: t('ph'),
    type: 'info',
  });
}

const HomeTasks = () => {
  const { t } = useLocale();
  const { data: { wallet } = {} } = useProvider();
  const addChain = useAddChainClick({ source: 'Home' });

  const tasks = React.useMemo(() => ([
    {
      id: 'confirm',
      icon: 'transactions' as const,
      title: t('t1'),
      description: t('t1p'),
      cta: t('open'),
      action: 'focus' as const,
    },
    {
      id: 'wallet',
      icon: 'wallet' as const,
      title: t('t2'),
      description: t('t2p'),
      cta: t('open'),
      action: 'focus' as const,
    },
    {
      id: 'addnet',
      icon: 'plus' as const,
      title: t('t3'),
      description: t('t3p'),
      cta: t('open'),
      action: 'addnet' as const,
    },
  ]), [ t ]);

  const handleFocus = React.useCallback(() => {
    focusHeroSearch(t);
  }, [ t ]);

  const handleAddNet = React.useCallback(async() => {
    if (!wallet) {
      toaster.create({
        title: t('connect'),
        type: 'info',
      });
      return;
    }
    await addChain();
  }, [ addChain, t, wallet ]);

  const taskHandlers = React.useMemo(() => ({
    focus: handleFocus,
    addnet: handleAddNet,
  }), [ handleAddNet, handleFocus ]);

  return (
    <Box as="section">
      <Box textAlign="center" mb={ 5 }>
        <Text as="h2" fontSize={{ base: 'xl', lg: '2xl' }} fontWeight={ 700 }>
          { t('tasksH') }
        </Text>
        <Text color="text.secondary" mt={ 1 }>
          { t('tasksT') }
        </Text>
      </Box>
      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, minmax(0, 1fr))' }} gap={ 4 }>
        { tasks.map((task) => (
          <TaskCard
            key={ task.id }
            icon={ task.icon }
            title={ task.title }
            description={ task.description }
            cta={ task.cta }
            onClick={ taskHandlers[task.action] }
          />
        )) }
      </Grid>
    </Box>
  );
};

export default React.memo(HomeTasks);
