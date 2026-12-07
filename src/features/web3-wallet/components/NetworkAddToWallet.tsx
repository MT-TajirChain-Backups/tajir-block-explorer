// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import config from 'src/config';

import { Button } from 'src/toolkit/chakra/button';
import { Image } from 'src/toolkit/chakra/image';

import useAddChainClick from '../hooks/useAddChainClick';
import useProvider from '../hooks/useProvider';

interface Props {
  source: 'Footer' | 'Top bar';
  onAddSuccess?: () => void;
}

const NetworkAddToWallet = ({ source, onAddSuccess }: Props) => {
  const { data: { wallet } = {} } = useProvider();

  const handleClick = useAddChainClick({ source, onSuccess: onAddSuccess });

  if (!wallet) {
    return null;
  }

  return (
    <Button
      variant="outline"
      size="2xs"
      borderWidth="1px"
      fontWeight="500"
      color="yellow.500"
      borderColor="yellow.500"
      onClick={ handleClick }
      _light={{
        backgroundColor: 'yellow.50',
      }}
      _dark={{
        backgroundColor: 'yellow.500/10',
      }}
    >
      <Image
        src="https://res.cloudinary.com/dd98ifrkd/image/upload/v1767863617/609DD8F3-B622-4A2D-99E7-12316BC973C4-fotor-bg-remover-2025112012277_1_4_jls0lm.svg"
        alt="Wallet Icon"
        boxSize={ 4 }
        mr={ 1 }
      />
      Add { config.chain.name }
    </Button>
  );
};

export default React.memo(NetworkAddToWallet);
