// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { Locale } from 'src/shared/i18n/types';

import dayjs from 'src/shared/date-and-time/dayjs';
import { translate } from 'src/shared/i18n/dictionaries';
import { useLocaleOptional } from 'src/shared/i18n/LocaleProvider';

import { DAY, HOUR, MINUTE, SECOND } from 'src/toolkit/utils/consts';

function getUnits(diff: number) {
  if (diff < MINUTE) {
    return [ SECOND, MINUTE ];
  }

  if (diff < HOUR) {
    return [ MINUTE, HOUR ];
  }

  if (diff < DAY) {
    return [ HOUR, DAY ];
  }

  return [ DAY, 2 * DAY ];
}

function getUpdateParams(ts: string | number) {
  const timeDiff = Date.now() - new Date(ts).getTime();
  const [ unit, higherUnit ] = getUnits(timeDiff);

  if (unit === DAY) {
    return { interval: DAY };
  }

  const leftover = unit - timeDiff % unit;

  return {
    startTimeout: unit === SECOND ?
      0 :
      // here we assume that in current dayjs locale time difference is rounded by Math.round function
      // so we have to update displayed value whenever time comes over the middle of the unit interval
      // since it will be rounded to the upper bound
      (leftover < unit / 2 ? leftover + unit / 2 : leftover - unit / 2) + SECOND,
    endTimeout: higherUnit - timeDiff + SECOND,
    interval: unit,
  };
}

function formatAgo(ts: string | number, locale: Locale) {
  const diff = Date.now() - new Date(ts).getTime();
  if (diff < 0) {
    return dayjs(ts).fromNow();
  }
  const seconds = Math.max(1, Math.round(diff / 1000));
  if (seconds < 60) {
    return translate(locale, 'ago_s', { n: seconds });
  }
  if (seconds < 3600) {
    return translate(locale, 'ago_m', { n: Math.round(seconds / 60) });
  }
  if (seconds < 86400) {
    return translate(locale, 'ago_h', { n: Math.round(seconds / 3600) });
  }
  if (seconds < 2592000) {
    return translate(locale, 'ago_d', { n: Math.round(seconds / 86400) });
  }
  return dayjs(ts).fromNow();
}

export default function useTimeAgoIncrement(ts: string | number | null, isEnabled?: boolean) {
  const locale = useLocaleOptional()?.locale ?? 'en';
  const [ value, setValue ] = React.useState(ts ? formatAgo(ts, locale) : null);

  React.useEffect(() => {
    if (ts !== null) {
      const timeouts: Array<number> = [];
      const intervals: Array<number> = [];

      const startIncrement = () => {
        const { startTimeout, interval, endTimeout } = getUpdateParams(ts);
        if (!startTimeout && !endTimeout) {
          return;
        }

        let intervalId: number;

        const startTimeoutId = window.setTimeout(() => {
          setValue(formatAgo(ts, locale));

          intervalId = window.setInterval(() => {
            setValue(formatAgo(ts, locale));
          }, interval);

          intervals.push(intervalId);
        }, startTimeout);

        const endTimeoutId = window.setTimeout(() => {
          window.clearInterval(intervalId);
          startIncrement();
        }, endTimeout);

        timeouts.push(startTimeoutId);
        timeouts.push(endTimeoutId);
      };

      setValue(formatAgo(ts, locale));

      isEnabled && startIncrement();

      !isEnabled && setValue(formatAgo(ts, locale));

      return () => {
        timeouts.forEach(window.clearTimeout);
        intervals.forEach(window.clearInterval);
      };
    }
  }, [ isEnabled, locale, ts ]);

  return value;
}
