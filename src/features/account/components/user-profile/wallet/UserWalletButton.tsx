// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { ButtonProps } from '@chakra-ui/react';
import { Box, Flex, HStack } from '@chakra-ui/react';
import React from 'react';

import { toolPillShell } from 'src/shell/top-bar/toolPill';

import config from 'src/config';
import useIsMobile from 'src/shared/hooks/useIsMobile';
import { useLocale } from 'src/shared/i18n/LocaleProvider';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Tooltip } from 'src/toolkit/chakra/tooltip';
import { shortenString } from 'src/toolkit/utils/texts';

import UserIdenticon from '../UserIdenticon';

interface Props {
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  isPending?: boolean;
  isAutoConnectDisabled?: boolean;
  address?: string;
  domain?: string;
}

const UserWalletButton = ({
  size: _size,
  variant: _variant,
  isPending,
  isAutoConnectDisabled,
  address,
  domain,
  ...rest
}: Props, ref: React.ForwardedRef<HTMLDivElement>) => {
  const isMobile = useIsMobile();
  const { t } = useLocale();
  const label = address ? (domain || shortenString(address)) : t('connect');

  return (
    <Tooltip
      content={ `Connect your wallet to ${ config.chain.name || 'Tajir Chain' }` }
      disabled={ isMobile || Boolean(address) }
      openDelay={ 300 }
      disableOnMobile
      contentProps={{
        fontSize: '13px',
        fontWeight: 500,
        px: 3,
        py: 2,
        borderRadius: '8px',
      }}
    >
      <Flex
        as="button"
        ref={ ref }
        { ...toolPillShell }
        gap={ 1.5 }
        px={ 2.5 }
        opacity={ isPending ? 0.7 : 1 }
        pointerEvents={ isPending ? 'none' : 'auto' }
        { ...rest }
      >
        { address ? (
          <HStack gap={ 1.5 }>
            <UserIdenticon address={ address } isAutoConnectDisabled={ isAutoConnectDisabled }/>
            <Box
              display={{ base: 'none', md: 'block' }}
              fontSize="13px"
              fontWeight={ 500 }
              color="text.primary"
              lineHeight="1"
              whiteSpace="nowrap"
            >
              { label }
            </Box>
          </HStack>
        ) : (
          <>
            <SpriteIcon name="wallet" boxSize={ 4 } color="text.secondary" flexShrink={ 0 }/>
            <Box fontSize="13px" fontWeight={ 500 } color="text.primary" lineHeight="1" whiteSpace="nowrap">
              { t('connect') }
            </Box>
          </>
        ) }
      </Flex>
    </Tooltip>
  );
};

export default React.memo(React.forwardRef(UserWalletButton));
