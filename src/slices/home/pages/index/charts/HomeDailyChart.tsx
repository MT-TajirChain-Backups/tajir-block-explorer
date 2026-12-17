// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Text } from '@chakra-ui/react';
import React from 'react';

import type { LineChartItem } from 'src/toolkit/components/charts/line/types';

import { Skeleton } from 'src/toolkit/chakra/skeleton';

const MONTHS = [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec' ];

type Props = {
  title: string;
  description: string;
  unit: string;
  isLoading: boolean;
  items: Array<LineChartItem> | undefined;
};

function dayLabel(date: Date) {
  return `${ date.getUTCDate() } ${ MONTHS[date.getUTCMonth()] }`;
}

function axisAnchor(place: number) {
  if (place === 0) {
    return 'start';
  }
  if (place === 1) {
    return 'middle';
  }
  return 'end';
}

function formatTick(value: number) {
  if (value >= 1000) {
    const thousands = value / 1000;
    return `${ thousands % 1 ? thousands.toFixed(1) : thousands.toFixed(0) }K`;
  }
  return String(Number(value.toFixed(2)));
}

const HomeDailyChart = ({ title, description, unit, isLoading, items }: Props) => {
  const points = (items ?? []).filter((item) => item.value !== null && item.value !== undefined);
  const values = points.map((item) => Number(item.value) || 0);
  const labels = points.map((item) => dayLabel(item.date));
  const last = values.length ? values[values.length - 1] : null;

  const svg = React.useMemo(() => {
    if (values.length < 2) {
      return null;
    }
    const width = 600;
    const height = 200;
    const left = 48;
    const right = 14;
    const top = 14;
    const bottom = 28;
    const max = Math.max(...values);
    const min = Math.min(...values) * 0.92;
    const span = max - min || 1;
    const step = (10 ** Math.floor(Math.log10(span))) / 2;
    let high = Math.ceil(max / step) * step;
    const low = Math.floor(min / step) * step;
    if (high === low) {
      high = low + step;
    }
    const count = values.length;
    const slot = (width - left - right) / (count - 1);
    const x = (index: number) => left + slot * index;
    const y = (value: number) => top + (height - top - bottom) * (1 - (value - low) / (high - low));
    const path = values.map((value, index) => `${ index ? 'L' : 'M' }${ x(index).toFixed(1) } ${ y(value).toFixed(1) }`).join(' ');
    const grid = Array.from({ length: 5 }, (_, index) => {
      const value = low + (high - low) * index / 4;
      const lineY = y(value);
      return { value, lineY };
    });
    const axis = [ 0, Math.floor((count - 1) / 2), count - 1 ];
    return { width, height, left, right, top, bottom, path, grid, axis, x, y, values, labels };
  }, [ labels, values ]);

  return (
    <Box>
      <Text as="h3" fontSize="0.98rem" fontWeight={ 600 } lineHeight="1.25" letterSpacing="-0.01em" _rtl={{ letterSpacing: 0 }}>{ title }</Text>
      <Text fontSize="13px" color="text.secondary" mt="2px">{ description }</Text>
      <Skeleton loading={ isLoading } mt="6px" display="block">
        <Text fontSize="1.4rem" fontWeight={ 600 } lineHeight="1.3">
          { last === null ? '—' : last.toLocaleString() }
          <Text as="span" fontSize="0.5em" fontWeight={ 500 } color="text.secondary" ms={ 2 }>{ unit }</Text>
        </Text>
      </Skeleton>
      { svg && (
        <svg viewBox={ `0 0 ${ svg.width } ${ svg.height }` } width="100%" height="auto" role="img" style={{ display: 'block', marginTop: '6px' }}>
          { svg.grid.map((line) => (
            <g key={ line.lineY }>
              <line
                x1={ svg.left }
                x2={ svg.width - svg.right }
                y1={ line.lineY }
                y2={ line.lineY }
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <text
                x={ svg.left - 7 }
                y={ line.lineY + 4 }
                textAnchor="end"
                fill="currentColor"
                opacity="0.55"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                { formatTick(line.value) }
              </text>
            </g>
          )) }
          <path
            d={ `${ svg.path } L${ svg.x(svg.values.length - 1) } ${ svg.height - svg.bottom } L${ svg.left } ${ svg.height - svg.bottom } Z` }
            fill="#0a7861"
            opacity="0.12"
          />
          <path d={ svg.path } fill="none" stroke="#0a7861" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round"/>
          <circle cx={ svg.x(svg.values.length - 1) } cy={ svg.y(svg.values[svg.values.length - 1]) } r="5" fill="#f3cd52" stroke="white" strokeWidth="2"/>
          { svg.axis.map((index, place) => (
            <text
              key={ index }
              x={ svg.x(index) }
              y={ svg.height - 8 }
              textAnchor={ axisAnchor(place) }
              fill="currentColor"
              opacity="0.55"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              { svg.labels[index] }
            </text>
          )) }
        </svg>
      ) }
    </Box>
  );
};

export default React.memo(HomeDailyChart);
