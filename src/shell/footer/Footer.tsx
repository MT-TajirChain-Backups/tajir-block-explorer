// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { GridProps, HTMLChakraProps } from '@chakra-ui/react';
import { Box, Grid, Flex, Text, VStack } from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

import type { CustomLinksGroup } from './types';

import useFetch from 'src/api/hooks/useFetch';
import type { ResourceError } from 'src/api/resources';

import { CONTENT_MAX_WIDTH } from 'src/shell/layout/utils';

import IndexingStatusInternalTxs from 'src/slices/chain/indexing-status/IndexingStatusInternalTxs';

import NetworkAddToWallet from 'src/features/web3-wallet/components/NetworkAddToWallet';

import config from 'src/config';
import AdditionalInfoButton from 'src/shared/buttons/AdditionalInfoButton';
import useIsMobile from 'src/shared/hooks/useIsMobile';

import {
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTrigger,
} from 'src/toolkit/chakra/dialog';
import { Link } from 'src/toolkit/chakra/link';
import {
  PopoverBody,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from 'src/toolkit/chakra/popover';
import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { copy } from 'src/toolkit/utils/htmlEntities';

import FooterCookieSettings from './FooterCookieSettings';
import FooterLinkItem from './FooterLinkItem';

const MAX_LINKS_COLUMNS = 4;

const Footer = () => {
  const TAJIR_LINKS = [
    {
      icon: 'link' as const,
      iconSize: '18px',
      text: 'Website',
      url: 'https://tajirchain.com',
    },
    {
      icon: 'social/linkedin' as const,
      iconSize: '18px',
      text: 'LinkedIn',
      url: 'https://www.linkedin.com/company/tajirchain/',
    },
    {
      icon: 'social/twitter' as const,
      iconSize: '18px',
      text: 'X (ex-Twitter)',
      url: 'https://x.com/tajirchain',
    },
  ];

  const fetch = useFetch();
  const isMobile = useIsMobile();

  const { isPlaceholderData, data: linksData } = useQuery<unknown, ResourceError<unknown>, Array<CustomLinksGroup>>({
    queryKey: [ 'footer-links' ],
    queryFn: async() => fetch(config.shell.footer.links || '', undefined, { resource: 'footer-links' }),
    enabled: Boolean(config.shell.footer.links),
    staleTime: Infinity,
    placeholderData: [],
  });

  const colNum = isPlaceholderData ? 1 : Math.min(linksData?.length || Infinity, MAX_LINKS_COLUMNS) + 1;

  const renderNetworkInfo = React.useCallback((gridArea?: GridProps['gridArea']) => {
    return (
      <Flex
        alignItems="center"
        gridArea={ gridArea }
        flexWrap="wrap"
        justifyContent="flex-start"
        columnGap={ 3 }
        rowGap={ 2 }
        mb={{ base: 5, lg: 8 }}
        _empty={{ display: 'none' }}
      >
        { !config.chain.indexingStatus.intTxs.isHidden && <IndexingStatusInternalTxs/> }
        { !config.features.multichain.isEnabled && <NetworkAddToWallet source="Footer"/> }
      </Flex>
    );
  }, []);

  const renderProjectInfo = React.useCallback((gridArea?: GridProps['gridArea']) => {
    const logoColor = { base: 'blue.600', _dark: 'white' };

    return (
      <Box gridArea={ gridArea }>
        <Flex columnGap={ 2 } textStyle="xs" alignItems="center">
          <span>Powered by</span>
          <Link
            href="https://www.blockscout.com"
            external
            noIcon
            display="inline-flex"
            color={ logoColor }
            _hover={{ color: logoColor }}
          >
            <img
              src="https://res.cloudinary.com/dd98ifrkd/image/upload/v1789478275/Link_SVG_fubo1q.svg"
              alt="Blockscout"
              width="80px"
            />
          </Link>
        </Flex>
        <Text mt={ 3 } fontSize="xs" lineHeight="tall">
          TJRScan is the block explorer for Tajir Chain.
          <br/>
          EVM-compatible Layer 2 built on the OP Stack · Connected to the{ ' ' }
          <Text as="span">
            Polygon AggLayer
          </Text>
        </Text>
        <Flex alignItems="center" columnGap={ 1.5 } mt={ 3 } textStyle="xs">
          <Text>
            { copy } 2026 Tajir Protocol Ltd. All rights reserved.
          </Text>

          { isMobile ? (
            <DialogRoot size="full">
              <DialogTrigger asChild>
                <AdditionalInfoButton aria-label="About explorer" color="inherit"/>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>About</DialogHeader>
                <DialogBody p={ 2 }>
                  <Text>
                    Explorer software based on Blockscout (GPL-3.0). Source
                    available
                  </Text>
                </DialogBody>
              </DialogContent>
            </DialogRoot>
          ) : (
            <PopoverRoot positioning={{ placement: 'top' }}>
              <PopoverTrigger>
                <AdditionalInfoButton aria-label="About explorer" color="inherit"/>
              </PopoverTrigger>
              <PopoverContent
                w="300px"
                borderWidth="1px"
                borderColor="border.divider"
                borderRadius="base"
              >
                <PopoverBody>
                  <Text fontSize="xs">
                    Explorer software based on Blockscout (GPL-3.0). Source
                    available
                  </Text>
                </PopoverBody>
              </PopoverContent>
            </PopoverRoot>
          ) }
        </Flex>
      </Box>
    );
  }, [ isMobile ]);

  const containerProps: HTMLChakraProps<'div'> = {
    as: 'footer',
    borderTopWidth: '1px',
    borderTopColor: 'border.divider',
    bg: { base: 'whiteAlpha.900', _dark: 'blackAlpha.900' },
  };

  const contentProps: GridProps = {
    px: { base: 4, lg: config.shell.navigation.layout === 'horizontal' ? 6 : 12, '2xl': 6 },
    py: { base: 4, lg: 8 },
    gridTemplateColumns: { base: '1fr', lg: 'minmax(auto, 620px) 1fr' },
    columnGap: { lg: '32px', xl: '100px' },
    maxW: `${ CONTENT_MAX_WIDTH }px`,
    m: '0 auto',
  };

  const renderRecaptcha = (gridArea?: GridProps['gridArea']) => {
    if (!config.services.reCaptcha.siteKey) {
      return <Box gridArea={ gridArea }/>;
    }

    return (
      <Box gridArea={ gridArea } textStyle="xs" mt={ 6 }>
        <span>This site is protected by reCAPTCHA and the Google </span>
        <Link href="https://policies.google.com/privacy" external noIcon>Privacy Policy</Link>
        <span> and </span>
        <Link href="https://policies.google.com/terms" external noIcon>Terms of Service</Link>
        <span> apply.</span>
      </Box>
    );
  };

  const renderCookieSettings = (gridArea?: GridProps['gridArea']) => {
    if (!config.services.usercentrics) {
      return <Box gridArea={ gridArea }/>;
    }

    return <FooterCookieSettings gridArea={ gridArea }/>;
  };

  if (config.shell.footer.links) {
    return (
      <Box { ...containerProps }>
        <Grid { ...contentProps }>
          <div>
            { renderNetworkInfo() }
            { renderProjectInfo() }
            { renderRecaptcha() }
            { renderCookieSettings() }
          </div>

          <Grid
            gap={{ base: 6, lg: colNum === MAX_LINKS_COLUMNS + 1 ? 2 : 8, xl: 12 }}
            gridTemplateColumns={{
              base: 'repeat(auto-fill, 160px)',
              lg: `repeat(${ colNum }, 135px)`,
              xl: `repeat(${ colNum }, 160px)`,
            }}
            justifyContent={{ lg: 'flex-end' }}
            mt={{ base: 8, lg: 0 }}
          >
            {
              ([
                { title: 'Tajir', links: TAJIR_LINKS },
                ...(linksData || []),
              ])
                .slice(0, colNum)
                .map(linkGroup => (
                  <Box key={ linkGroup.title }>
                    <Skeleton fontWeight={ 500 } mb={ 3 } display="inline-block" loading={ isPlaceholderData }>{ linkGroup.title }</Skeleton>
                    <VStack gap={ 1 } alignItems="start">
                      { linkGroup.links.map(link => <FooterLinkItem { ...link } key={ link.text } isLoading={ isPlaceholderData }/>) }
                    </VStack>
                  </Box>
                ))
            }
          </Grid>
        </Grid>
      </Box>
    );
  }

  return (
    <Box { ...containerProps }>
      <Grid
        { ...contentProps }
        gridTemplateAreas={{
          lg: `
          "network links-top"
          "info links-bottom"
          "recaptcha links-bottom"
          "cookie-settings links-bottom"
        `,
        }}
      >

        { renderNetworkInfo({ lg: 'network' }) }
        { renderProjectInfo({ lg: 'info' }) }
        { renderRecaptcha({ lg: 'recaptcha' }) }
        { renderCookieSettings({ lg: 'cookie-settings' }) }

        <Grid
          gridArea={{ lg: 'links-bottom' }}
          gap={ 3 }
          alignContent="end"
          justifyContent={{ base: 'flex-start', lg: 'flex-end' }}
          alignSelf={{ lg: 'end' }}
          mt={{ base: 8, lg: 0 }}
        >
          { TAJIR_LINKS.map(link => <FooterLinkItem { ...link } key={ link.text }/>) }
        </Grid>
      </Grid>
    </Box>
  );
};

export default React.memo(Footer);
