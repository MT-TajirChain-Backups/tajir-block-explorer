// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box } from '@chakra-ui/react';
import React from 'react';

import config from 'src/config';
import * as analytics from 'src/shared/analytics';
import useIsMobile from 'src/shared/hooks/useIsMobile';
import { route } from 'src/shared/router/routes';

import { Image } from 'src/toolkit/chakra/image';
import { Link } from 'src/toolkit/chakra/link';

const getGasFeature = config.features.getGasButton;

function getUtmSource() {
  const host = config.app.host || 'blockscout';
  return host.replace(/^www\./, '').split(':')[0];
}

const GetGasButton = () => {
  const isMobile = useIsMobile();

  const onGetGasClick = React.useCallback(() => {
    analytics.logEvent(analytics.EventTypes.BUTTON_CLICK, { Content: 'Get gas', Source: 'address' });
  }, []);

  if (getGasFeature.isEnabled && !isMobile && getGasFeature.items.length > 0) {
    return (
      <>
        { getGasFeature.items.map((item, index) => {
          try {
            const dappId = item.dappId;
            const urlObj = new URL(item.url);

            urlObj.searchParams.append('utm_source', getUtmSource());
            urlObj.searchParams.append('utm_medium', 'address');

            const url = urlObj.toString();
            const isInternal = typeof dappId === 'string';

            return (
              <React.Fragment key={ `${ item.name }-${ index }` }>
                <Box h="1px" w="8px" bg="border.divider" mx={ 1 }/>
                <Link
                  href={ isInternal ? route({ pathname: '/apps/[id]', query: { id: dappId, url } }) : url }
                  external={ !isInternal }
                  display="flex"
                  alignItems="center"
                  textStyle="xs"
                  onClick={ onGetGasClick }
                >
                  { item.logoUrl && (
                    <Image
                      src={ item.logoUrl }
                      alt={ item.name }
                      boxSize="14px"
                      mr={ 1 }
                    />
                  ) }
                  { item.name }
                </Link>
              </React.Fragment>
            );
          } catch {
            return null;
          }
        }) }
      </>
    );
  }

  return null;
};

export default GetGasButton;
