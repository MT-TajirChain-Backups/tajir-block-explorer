// SPDX-License-Identifier: LicenseRef-Blockscout

import type { schemas } from '@blockscout/api-types';

/** Stats API payload plus optional secondary-coin 24h change (not yet on generated schemas). */
export type StatsResponse = schemas['StatsResponse'] & {
  secondary_coin_price_change_percentage?: number | null;
};
