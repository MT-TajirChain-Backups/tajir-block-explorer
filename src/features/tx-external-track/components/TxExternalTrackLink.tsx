// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box } from '@chakra-ui/react';
import React from 'react';

import config from 'src/config';

import { Link } from 'src/toolkit/chakra/link';

type Props = {
  hash: string;
};

const feature = config.features.txExternalTrack;

function buildUrl(hash: string) {
  if (!feature.isEnabled) {
    return '';
  }

  const domain = (config.app.host || '').replace(/^www\./, '').split(':')[0];

  return feature.urlTemplate
    .replaceAll('{hash}', encodeURIComponent(hash))
    .replaceAll('{domain}', encodeURIComponent(domain));
}

const TxExternalTrackLink = ({ hash }: Props) => {
  if (!feature.isEnabled) {
    return null;
  }

  return (
    <Link
      href={ buildUrl(hash) }
      external
      noIcon
      variant="plain"
      ml="auto"
      flexShrink={ 0 }
      display="inline-flex"
      alignItems="center"
      gap={{ base: '6px', lg: '8px' }}
      whiteSpace="nowrap"
      textDecoration="none"
      fontWeight="600"
      fontSize={{ base: '13px', lg: 'md' }}
      lineHeight="1.2"
      px={{ base: '10px', lg: '16px' }}
      py={{ base: '6px', lg: '10px' }}
      borderRadius={{ base: '8px', lg: '10px' }}
      borderWidth="1px"
      borderStyle="solid"
      borderColor="rgba(255, 255, 255, 0.28)"
      color="#fff"
      bg="#0b1424"
      _hover={{
        textDecoration: 'none',
        color: '#fff',
        bg: '#0b1424',
        borderColor: 'rgba(255, 255, 255, 0.45)',
      }}
      _active={{
        color: '#fff',
        bg: '#0b1424',
        borderColor: 'rgba(255, 255, 255, 0.28)',
      }}
    >
      <Box boxSize={{ base: '14px', lg: '18px' }} flexShrink={ 0 } aria-hidden="true">
        <svg viewBox="0 0 64 64" width="100%" height="100%">
          <ellipse cx="20" cy="46" rx="5" ry="7.5" fill="#d9ad57" opacity="0.4"/>
          <ellipse cx="31" cy="32" rx="5.5" ry="8" fill="#d9ad57" opacity="0.7"/>
          <ellipse cx="44" cy="18" rx="6" ry="8.5" fill="#d9ad57"/>
        </svg>
      </Box>
      { feature.text }
    </Link>
  );
};

export default React.memo(TxExternalTrackLink);
