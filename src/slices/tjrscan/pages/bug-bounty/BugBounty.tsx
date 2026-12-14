// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text, List } from '@chakra-ui/react';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';

import { ContentCard } from 'src/slices/home/components/cards';

import type { MessageKey } from 'src/shared/i18n/dictionaries';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Badge } from 'src/toolkit/chakra/badge';
import { Heading } from 'src/toolkit/chakra/heading';

const SECURITY_EMAIL = 'support@tajirchain.com';

const CheckList = ({ keys, variant }: { keys: Array<MessageKey>; variant: 'yes' | 'no' }) => {
  const { t } = useLocale();
  return (
    <List.Root gap={ 2 } variant="plain">
      { keys.map((key) => (
        <List.Item key={ key } display="flex" alignItems="flex-start" gap={ 2 }>
          <SpriteIcon
            name={ variant === 'yes' ? 'check' : 'cross' }
            boxSize={ 4 }
            mt="3px"
            color={ variant === 'yes' ? 'green.500' : 'red.500' }
            flexShrink={ 0 }
          />
          <Text as="span" fontSize="sm">{ t(key) }</Text>
        </List.Item>
      )) }
    </List.Root>
  );
};

const SectionCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <ContentCard p={{ base: 4, lg: 5 }} h="100%">
    <Heading level="3" mb={ 3 }>{ title }</Heading>
    { children }
  </ContentCard>
);

const BugBounty = () => {
  const { t } = useLocale();

  const rewards = [
    { label: 'bbR1' as const, value: 'bbRV' as const, palette: 'red' as const },
    { label: 'bbR2' as const, value: 'bbRV' as const, palette: 'orange' as const },
    { label: 'bbR3' as const, value: 'bbRV' as const, palette: 'gray' as const },
    { label: 'bbR4' as const, value: 'bbRV4' as const, palette: 'gray' as const },
  ];

  return (
    <Box maxW="1200px" mx="auto" w="100%">
      <PageTitle title={ t('bugBounty') }/>
      <Text color="text.secondary" mt={ -4 } mb={ 6 } fontSize="sm">
        { t('bbP') }
      </Text>

      <Grid gap={ 4 }>
        <SectionCard title={ t('bbG') }>
          <CheckList keys={ [ 'bbG1', 'bbG2', 'bbG3', 'bbG4' ] } variant="yes"/>
        </SectionCard>

        <SectionCard title={ t('bbR') }>
          <Text fontSize="sm" color="text.secondary" mb={ 3 }>
            { t('bbRP') }
          </Text>
          <Box
            bg={{ _light: '#F7F8F6', _dark: 'whiteAlpha.50' }}
            borderRadius="10px"
            px={ 3.5 }
            mb={ 3 }
          >
            { rewards.map((row) => (
              <Flex
                key={ row.label }
                alignItems="center"
                justifyContent="space-between"
                gap={ 3 }
                py={ 2.5 }
                borderBottomWidth="1px"
                borderColor="border.divider"
                fontSize="sm"
                flexWrap="wrap"
                _last={{ borderBottomWidth: 0 }}
              >
                <Badge colorPalette={ row.palette }>{ t(row.label) }</Badge>
                <Text fontSize="sm" fontWeight={ 600 } textAlign="end">{ t(row.value) }</Text>
              </Flex>
            )) }
          </Box>
          <Text fontSize="xs" color="text.secondary">
            { t('bbRN') }
          </Text>
        </SectionCard>

        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={ 4 }>
          <SectionCard title={ t('bbS') }>
            <Text fontSize="sm" color="text.secondary" mb={ 3 }>
              { t('bbSP') }
            </Text>
            <CheckList keys={ [ 'bbS1', 'bbS2', 'bbS3', 'bbS4', 'bbS5', 'bbS6', 'bbS7' ] } variant="yes"/>
          </SectionCard>

          <SectionCard title={ t('bbO') }>
            <Text fontSize="sm" color="text.secondary" mb={ 3 }>
              { t('bbOP') }
            </Text>
            <CheckList keys={ [ 'bbO1', 'bbO2', 'bbO3', 'bbO4', 'bbO5', 'bbO6', 'bbO7', 'bbO8' ] } variant="no"/>
          </SectionCard>
        </Grid>

        <SectionCard title={ t('bbH') }>
          <CheckList keys={ [ 'bbH1', 'bbH2', 'bbH3' ] } variant="yes"/>
          <Flex alignItems="center" gap={ 2 } flexWrap="wrap" mt={ 4 }>
            <Text fontSize="sm">{ t('bbHE') }</Text>
            <Text fontFamily="mono" fontWeight={ 700 } dir="ltr">{ SECURITY_EMAIL }</Text>
            <CopyToClipboard text={ SECURITY_EMAIL } boxSize={ 5 }/>
          </Flex>
        </SectionCard>

        <SectionCard title={ t('bbF') }>
          <Text fontSize="sm" color="text.secondary">
            { t('bbFP') }
          </Text>
        </SectionCard>
      </Grid>
    </Box>
  );
};

export default BugBounty;
