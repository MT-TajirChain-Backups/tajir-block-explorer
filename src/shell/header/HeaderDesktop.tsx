// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { HStack, Box } from '@chakra-ui/react';
import React from 'react';

import { CONTENT_MAX_WIDTH } from 'src/shell/layout/utils';

import SearchBar from 'src/slices/search/components/search-bar/SearchBarDesktop';

import UserProfileDesktop from 'src/features/account/components/user-profile/UserProfileDesktop';
import RewardsButton from 'src/features/rewards/components/RewardsButton';

import config from 'src/config';

type Props = {
  renderSearchBar?: () => React.ReactNode;
  hideSearchBar?: boolean;
};

const isHorizontal = config.shell.navigation.layout === 'horizontal';

const HeaderDesktop = ({ renderSearchBar, hideSearchBar }: Props) => {
  if (hideSearchBar && !renderSearchBar) {
    if (config.shell.navigation.layout !== 'vertical') {
      return null;
    }
  }

  let searchBar: React.ReactNode = null;
  if (!hideSearchBar) {
    searchBar = renderSearchBar ? renderSearchBar() : <SearchBar/>;
  }

  return (
    <HStack
      as="header"
      display={{ base: 'none', lg: 'flex' }}
      width="100%"
      maxW={ isHorizontal ? `${ CONTENT_MAX_WIDTH }px` : undefined }
      mx={ isHorizontal ? 'auto' : undefined }
      alignItems="center"
      justifyContent="center"
      gap={ isHorizontal ? 4 : 6 }
      pt={ isHorizontal ? 4 : undefined }
      pb={ isHorizontal ? 2 : undefined }
    >
      { searchBar ? (
        <Box width="100%" minW={ 0 } css={ isHorizontal ? {
          '& form': {
            borderRadius: '12px',
            overflow: 'hidden',
          },
          '& input': {
            borderWidth: '1px !important',
            borderRadius: '12px',
          },
        } : undefined }
        >
          { searchBar }
        </Box>
      ) : null }
      { config.shell.navigation.layout === 'vertical' && (
        <Box display="flex" gap={ 2 } flexShrink={ 0 }>
          { config.features.rewards.isEnabled && <RewardsButton/> }
          <UserProfileDesktop buttonVariant="header"/>
        </Box>
      ) }
    </HStack>
  );
};

export default React.memo(HeaderDesktop);
