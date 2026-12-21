// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import type { IconName } from 'public/icons/name';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';

import { ContentCard, TaskCard } from 'src/slices/home/components/cards';

import useAddChainClick from 'src/features/web3-wallet/hooks/useAddChainClick';
import useProvider from 'src/features/web3-wallet/hooks/useProvider';

import config from 'src/config';
import type { MessageKey } from 'src/shared/i18n/dictionaries';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import { useRouter } from 'src/shared/router/useRouter';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Button } from 'src/toolkit/chakra/button';
import { Heading } from 'src/toolkit/chakra/heading';
import { toaster } from 'src/toolkit/chakra/toaster';

const NETWORK_ADDED_STORAGE_KEY = 'tjrscan:network-added';

function readNetworkAddedFlag(chainId: string | number | undefined): boolean {
  if (chainId === undefined || chainId === null || chainId === '') {
    return false;
  }
  try {
    return window.localStorage.getItem(NETWORK_ADDED_STORAGE_KEY) === String(chainId);
  } catch {
    return false;
  }
}

function writeNetworkAddedFlag(chainId: string | number | undefined): void {
  if (chainId === undefined || chainId === null || chainId === '') {
    return;
  }
  try {
    window.localStorage.setItem(NETWORK_ADDED_STORAGE_KEY, String(chainId));
  } catch {}
}

function parseChainId(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string' && value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

type Tool = {
  id: string;
  titleKey: MessageKey;
  descKey: MessageKey;
  icon: IconName;
  href?: string;
  external?: boolean;
  pathname?: '/api-docs' | '/contract-verification' | '/gas-tracker' | '/verified-contracts' | '/accounts' | '/bridge';
};

const TOOLS: Array<Tool> = [
  {
    id: 'api',
    titleKey: 'd1',
    descKey: 'd1p',
    icon: 'navigation/api_docs',
    pathname: '/api-docs',
  },
  {
    id: 'verify',
    titleKey: 'd2',
    descKey: 'd2p',
    icon: 'verified',
    pathname: '/contract-verification',
  },
  {
    id: 'bridge',
    titleKey: 'd3',
    descKey: 'd3p',
    icon: 'swap',
    pathname: '/bridge',
  },
  {
    id: 'gas',
    titleKey: 'd4',
    descKey: 'd4p',
    icon: 'gas',
    pathname: '/gas-tracker',
  },
  {
    id: 'contracts',
    titleKey: 'd5',
    descKey: 'd5p',
    icon: 'navigation/verified_contracts',
    pathname: '/verified-contracts',
  },
  {
    id: 'accounts',
    titleKey: 'd6',
    descKey: 'd6p',
    icon: 'wallet',
    pathname: '/accounts',
  },
];

type ToolCardProps = {
  tool: Tool;
  onSelect: (tool: Tool) => void;
};

const DeveloperToolCard = ({ tool, onSelect }: ToolCardProps) => {
  const { t } = useLocale();
  const handleClick = React.useCallback(() => {
    onSelect(tool);
  }, [ onSelect, tool ]);

  return (
    <TaskCard
      icon={ tool.icon }
      title={ t(tool.titleKey) }
      description={ t(tool.descKey) }
      cta={ t('open') }
      onClick={ handleClick }
    />
  );
};

const Developers = () => {
  const { t } = useLocale();
  const router = useRouter();
  const { data: { wallet, provider } = {} } = useProvider();
  const targetChainId = parseChainId(config.chain.id);

  const [ isNetworkAdded, setIsNetworkAdded ] = React.useState(false);

  const markNetworkAdded = React.useCallback(() => {
    writeNetworkAddedFlag(config.chain.id);
    setIsNetworkAdded(true);
  }, []);

  const addChain = useAddChainClick({ source: 'Home', onSuccess: markNetworkAdded });

  React.useEffect(() => {
    if (readNetworkAddedFlag(config.chain.id)) {
      setIsNetworkAdded(true);
    }
  }, []);

  React.useEffect(() => {
    if (!provider || targetChainId === undefined) {
      return;
    }

    let cancelled = false;

    const syncFromProvider = async(rawChainId?: unknown) => {
      try {
        const value = rawChainId ?? await provider.request({ method: 'eth_chainId' });
        const current = parseChainId(value);
        if (!cancelled && current === targetChainId) {
          markNetworkAdded();
        }
      } catch {}
    };

    void syncFromProvider();

    const onChainChanged = (chainId: string) => {
      void syncFromProvider(chainId);
    };

    provider.on?.('chainChanged', onChainChanged);
    return () => {
      cancelled = true;
      provider.removeListener?.('chainChanged', onChainChanged);
    };
  }, [ markNetworkAdded, provider, targetChainId ]);

  const networkRows = React.useMemo(() => ([
    { key: 'netName' as const, value: config.chain.name },
    { key: 'rpc' as const, value: config.chain.rpcUrls?.[0] || '' },
    { key: 'cid' as const, value: String(config.chain.id || '') },
    { key: 'sym' as const, value: config.chain.currency.symbol || '' },
    { key: 'explorer' as const, value: config.app.baseUrl || (typeof window !== 'undefined' ? window.location.origin : '') },
  ].filter((row) => Boolean(row.value))), []);

  const handleAddNetwork = React.useCallback(async() => {
    if (!wallet) {
      toaster.create({
        title: t('connect'),
        type: 'info',
      });
      return;
    }
    await addChain();
  }, [ addChain, t, wallet ]);

  const handleTool = React.useCallback((tool: Tool) => {
    if (tool.external && tool.href) {
      window.open(tool.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (tool.pathname) {
      router.push({ pathname: tool.pathname });
    }
  }, [ router ]);

  return (
    <Box maxW="1200px" mx="auto" w="100%">
      <PageTitle title={ t('developers') }/>
      <Text color="text.secondary" mt={ -4 } mb={ 6 } fontSize="sm">
        { t('devP') }
      </Text>

      <ContentCard p={{ base: 4, lg: 5 }} mb={ 8 }>
        <Flex
          alignItems={{ base: 'stretch', sm: 'center' }}
          justifyContent="space-between"
          gap={ 3 }
          flexWrap="wrap"
          mb={ 4 }
        >
          <Heading level="3">{ t('netH') }</Heading>
          { !isNetworkAdded && (
            <Button size="sm" bg="#F3CD52" color="black" _hover={{ bg: '#E8C045' }} onClick={ handleAddNetwork }>
              { t('anBtn') }
            </Button>
          ) }
        </Flex>

        <Box>
          { networkRows.map((row) => (
            <Flex
              key={ row.key }
              alignItems={{ base: 'stretch', sm: 'center' }}
              flexDirection={{ base: 'column', sm: 'row' }}
              gap={{ base: 1.5, sm: 3 }}
              py={ 2.5 }
              borderBottomWidth="1px"
              borderColor="border.divider"
              _last={{ borderBottomWidth: 0 }}
              minW={ 0 }
            >
              <Text flexShrink={ 0 } w={{ sm: '110px', md: '140px' }} fontSize="sm" color="text.secondary">
                { t(row.key) }
              </Text>
              <Flex alignItems="center" gap={ 2 } minW={ 0 } flex="1">
                <Text
                  flex="1"
                  minW={ 0 }
                  fontFamily="mono"
                  fontSize="sm"
                  overflow="hidden"
                  textOverflow="ellipsis"
                  whiteSpace="nowrap"
                  dir="ltr"
                >
                  { row.value }
                </Text>
                <CopyToClipboard text={ row.value || '' } boxSize={ 5 } flexShrink={ 0 }/>
              </Flex>
            </Flex>
          )) }
        </Box>
      </ContentCard>

      <Heading level="2" mb={ 4 }>{ t('toolsH') }</Heading>
      <Grid
        templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
        gap={ 4 }
      >
        { TOOLS.map((tool) => (
          <DeveloperToolCard
            key={ tool.id }
            tool={ tool }
            onSelect={ handleTool }
          />
        )) }
      </Grid>
    </Box>
  );
};

export default Developers;
