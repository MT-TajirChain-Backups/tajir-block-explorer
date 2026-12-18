// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { chakra } from '@chakra-ui/react';
import React from 'react';

import config from 'src/config';
import { route } from 'src/shared/router/routes';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { useColorModeValue } from 'src/toolkit/chakra/color-mode';
import { Image, type ImageProps } from 'src/toolkit/chakra/image';

import { INVERT_FILTER } from './consts';

const LogoFallback = ({ height = '30px' }: { height?: ImageProps['h'] }) => {
  return (
    <SpriteIcon
      name="networks/logo-placeholder"
      width={{ base: '100px', lg: '120px' }}
      height={ height }
      color={{ base: 'blue.600', _dark: 'white' }}
      aria-label="Network logo placeholder"
    />
  );
};

type Props = {
  className?: string;
  logoHeight?: ImageProps['h'];
};

const NetworkLogo = ({ className, logoHeight = '28px' }: Props) => {
  // Navbar uses the square icon plus the TJRscan wordmark.
  // The wide NEXT_PUBLIC_NETWORK_LOGO stays in env for other surfaces.
  const iconSrc = useColorModeValue(
    config.chain.icon.default,
    config.chain.icon.dark || config.chain.icon.default,
  );

  return (
    <chakra.a
      className={ className }
      href={ route({ pathname: '/' }) }
      aria-label="TJRscan"
      display="inline-flex"
      alignItems="center"
      gap="9px"
      minW={ 0 }
      _hover={{ textDecoration: 'none' }}
    >
      <Image
        h={ logoHeight }
        w={ logoHeight }
        flexShrink={ 0 }
        src={ iconSrc }
        alt=""
        fallback={ <LogoFallback height={ logoHeight }/> }
        filter={{ _dark: !config.chain.icon.dark ? INVERT_FILTER : undefined }}
        objectFit="contain"
      />
      <chakra.span
        fontWeight={ 700 }
        fontSize="17px"
        lineHeight="1"
        letterSpacing="-0.01em"
        color={{ _light: '#0c1412', _dark: '#f1f3f0' }}
        whiteSpace="nowrap"
      >
        TJR
        <chakra.b fontWeight={ 700 } color={{ _light: '#7a5800', _dark: '#f3cd52' }}>
          scan
        </chakra.b>
      </chakra.span>
    </chakra.a>
  );
};

export default React.memo(chakra(NetworkLogo));
