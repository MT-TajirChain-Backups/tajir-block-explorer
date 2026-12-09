// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { chakra, type HTMLChakraProps } from '@chakra-ui/react';
import React from 'react';

/** Keep hashes, addresses, and numbers LTR inside RTL pages. */
const LtrIsland = ({ children, ...rest }: HTMLChakraProps<'span'>) => {
  return (
    <chakra.span dir="ltr" display="inline-block" maxW="100%" { ...rest }>
      { children }
    </chakra.span>
  );
};

export default React.memo(LtrIsland);
