// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Text } from '@chakra-ui/react';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';

import { ContentCard } from 'src/slices/home/components/cards';

import { useLocale } from 'src/shared/i18n/LocaleProvider';

const ROWS: Array<[ string, string ]> = [
  [ 'Hosting', 'Static files. Serve the app for every path. No extra build step is needed beyond the Next.js frontend.' ],
  [ 'URLs',
    'Same scheme as Blockscout so existing links keep working: /tx/{hash}, /address/{hash}, ' +
    '/block/{number}, /token/{hash}, /txs, /blocks, /tokens, /api-docs, /contract-verification, ' +
    '/verified-contracts, /accounts, /gas-tracker, /search-results?q=' ],
  [ 'Wired to the live API',
    'Home counters and lists, transactions, token transfers, transaction receipt, blocks, ' +
    'wallet page, token page, top wallets, published contracts, fee tracker, search, daily chart.' ],
  [ 'Bridge',
    'The Bridge page asks where the tokens are and how much to move, then opens the official bridge. ' +
    'Testnet opens bridge.testnet.tajirchain.com. The transfer stays in the bridge app.' ],
  [ 'Verified wallets',
    'The Verified wallets page is mainnet only and lists the dated Ethereum allocation snapshot. ' +
    'On testnet the home supply card shows 0 tTJR and the page is not linked. ' +
    'Verified names on Tajir Chain addresses come from Blockscout public tags.' ],
  [ 'System transactions', 'OP Stack L1 attribute deposits are hidden in Simple mode. Advanced keeps the full transaction table.' ],
  [ 'Fees',
    'Always shown in the chain token, never converted to USD. Contract transactions can include ' +
    'the Ethereum data fee on top of the execution fee.' ],
  [ 'Languages and theme',
    'Eight languages: English, Arabic, French, Turkish, Indonesian, Urdu, Chinese, Russian. ' +
    'Arabic and Urdu switch the page to right-to-left. Theme follows the device, with a manual switch.' ],
  [ 'Not rebuilt from the old frontend',
    'Contract read and write, state changes and raw trace, OP Stack batches, deposits, withdrawals, ' +
    'output roots, watch list, private tags, API keys, and NFT pages stay on the Blockscout screens.' ],
  [ 'Indexing',
    'Internal transactions, verified contract source, method names, name search, and several counters ' +
    'depend on the backend finishing indexing. The UI cannot invent rows the API does not return.' ],
];

const DeveloperNotes = () => {
  const { t } = useLocale();

  return (
    <Box maxW="1200px" mx="auto" w="100%">
      <PageTitle title={ t('handoff') }/>
      <Text color="text.secondary" mt={ -4 } mb={ 6 } fontSize="sm">
        Notes for the integration team. This page is linked from the footer.
      </Text>
      <ContentCard p={ 0 } overflow="hidden">
        <Box as="table" w="100%" dir="ltr" textAlign="left" fontSize="sm">
          <Box as="thead" bg={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.100' }}>
            <Box as="tr">
              <Box as="th" textAlign="left" px={ 4 } py={ 3 }>Topic</Box>
              <Box as="th" textAlign="left" px={ 4 } py={ 3 }>Details</Box>
            </Box>
          </Box>
          <Box as="tbody">
            { ROWS.map(([ topic, detail ]) => (
              <Box as="tr" key={ topic } borderTopWidth="1px" borderColor="border.divider">
                <Box as="td" px={ 4 } py={ 3 } verticalAlign="top" fontWeight={ 700 } w="220px">{ topic }</Box>
                <Box as="td" px={ 4 } py={ 3 } verticalAlign="top" color="text.secondary">{ detail }</Box>
              </Box>
            )) }
          </Box>
        </Box>
      </ContentCard>
    </Box>
  );
};

export default DeveloperNotes;
