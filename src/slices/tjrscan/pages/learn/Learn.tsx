// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';

import { ContentCard } from 'src/slices/home/components/cards';

import type { MessageKey } from 'src/shared/i18n/dictionaries';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Button } from 'src/toolkit/chakra/button';
import { Heading } from 'src/toolkit/chakra/heading';

const STEPS: Array<{ title: MessageKey; body: MessageKey }> = [
  { title: 'h1s', body: 'h1p' },
  { title: 'h2s', body: 'h2p' },
  { title: 'h3s', body: 'h3p' },
];

const GLOSSARY: Array<{ term: MessageKey; body: MessageKey }> = [
  { term: 'g1', body: 'g1p' },
  { term: 'g2', body: 'g2p' },
  { term: 'g3', body: 'g3p' },
  { term: 'g4', body: 'g4p' },
  { term: 'g5', body: 'g5p' },
  { term: 'g6', body: 'g6p' },
];

const Learn = () => {
  const { t } = useLocale();
  const router = useRouter();

  const handleSearch = React.useCallback(() => {
    router.push({ pathname: '/', query: { focus: 'search' } });
  }, [ router ]);

  return (
    <Box maxW="1200px" mx="auto" w="100%">
      <PageTitle title={ t('learn') }/>
      <Text color="text.secondary" mt={ -4 } mb={ 6 } fontSize="sm">
        { t('learnP') }
      </Text>

      <ContentCard
        p={{ base: 5, lg: 6 }}
        mb={ 8 }
        display="grid"
        gap={ 4.5 }
      >
        <Heading level="3">{ t('howH') }</Heading>
        <Box as="ol" display="grid" gap={ 3.5 } listStyleType="none" m={ 0 } p={ 0 }>
          { STEPS.map(({ title, body }, index) => (
            <Flex as="li" key={ title } gap={ 3.5 } alignItems="flex-start">
              <Flex
                alignItems="center"
                justifyContent="center"
                boxSize="34px"
                borderRadius="full"
                bg="#F3CD52"
                color="black"
                fontWeight={ 700 }
                fontSize="sm"
                flexShrink={ 0 }
              >
                { index + 1 }
              </Flex>
              <Box>
                <Text as="b" fontWeight={ 600 } display="block">{ t(title) }</Text>
                <Text fontSize="sm" color="text.secondary">{ t(body) }</Text>
              </Box>
            </Flex>
          )) }
        </Box>
        <Flex ps={{ base: 0, sm: '48px' }} justifyContent="flex-start">
          <Button
            onClick={ handleSearch }
            size="md"
            px={ 5 }
            gap={ 2 }
            w={{ base: '100%', sm: 'auto' }}
            bg="#F3CD52"
            color="black"
            _hover={{ bg: '#E8C045' }}
          >
            <SpriteIcon name="search" boxSize={ 4 }/>
            { t('search') }
          </Button>
        </Flex>
      </ContentCard>

      <Box textAlign="start" mb={ 4 }>
        <Heading level="2">{ t('glH') }</Heading>
      </Box>
      <Grid
        templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
        gap={ 4 }
      >
        { GLOSSARY.map(({ term, body }) => (
          <ContentCard key={ term } p={{ base: 4, lg: 5 }}>
            <Text as="b" fontWeight={ 700 } display="block" mb={ 1 }>
              { t(term) }
            </Text>
            <Text fontSize="sm" color="text.secondary">
              { t(body) }
            </Text>
          </ContentCard>
        )) }
      </Grid>
    </Box>
  );
};

export default Learn;
