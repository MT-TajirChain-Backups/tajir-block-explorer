// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Text } from '@chakra-ui/react';
import React from 'react';
import { createPortal } from 'react-dom';

import type { LineChartItem } from 'src/toolkit/components/charts/line/types';

import { useColorModeValue } from 'src/toolkit/chakra/color-mode';
import { Skeleton } from 'src/toolkit/chakra/skeleton';

const MONTHS = [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec' ];

type Props = {
  title: string;
  description: string;
  unit: string;
  isLoading: boolean;
  items: Array<LineChartItem> | undefined;
  wide?: boolean;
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

function ChartHit({ index, x, y, slot, top, plotBottom, guide, dotStroke, onHover }: {
  index: number;
  x: number;
  y: number;
  slot: number;
  top: number;
  plotBottom: number;
  guide: string;
  dotStroke: string;
  onHover: (index: number, rect: DOMRect) => void;
}) {
  const enter = React.useCallback((event: React.MouseEvent<SVGGElement>) => {
    onHover(index, event.currentTarget.getBoundingClientRect());
  }, [ index, onHover ]);
  return (
    <g className="hp" onMouseEnter={ enter }>
      <rect x={ x - slot / 2 } y={ top } width={ slot } height={ plotBottom - top } fill="transparent" style={{ cursor: 'crosshair' }}/>
      <line className="hp-line" x1={ x } x2={ x } y1={ top } y2={ plotBottom } stroke={ guide } strokeWidth="1" pointerEvents="none"/>
      <circle className="hp-dot" cx={ x } cy={ y } r="6" fill="#f3cd52" stroke={ dotStroke } strokeWidth="2" pointerEvents="none"/>
    </g>
  );
}

function ChartTip({ text, anchor, bg, border, shadow }: {
  text: string;
  anchor: DOMRect;
  bg: string;
  border: string;
  shadow: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [ pos, setPos ] = React.useState<{ left: number; top: number } | null>(null);

  React.useLayoutEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }
    const width = node.offsetWidth;
    const height = node.offsetHeight;
    const left = Math.min(Math.max(8, anchor.left + anchor.width / 2 - width / 2), window.innerWidth - width - 8);
    let top = anchor.top - height - 8;
    if (top < 8) {
      top = anchor.bottom + 8;
    }
    setPos({ left, top });
  }, [ anchor, text ]);

  return createPortal(
    <Box
      ref={ ref }
      position="fixed"
      left={ pos ? `${ pos.left }px` : '0' }
      top={ pos ? `${ pos.top }px` : '0' }
      zIndex={ 40 }
      visibility={ pos ? 'visible' : 'hidden' }
      pointerEvents="none"
      maxW="290px"
      px="14px"
      py="11px"
      borderRadius="10px"
      borderWidth="1px"
      borderColor={ border }
      bg={ bg }
      boxShadow={ shadow }
      fontSize="13px"
      lineHeight="1.6"
    >
      { text }
    </Box>,
    document.body,
  );
}

function formatTick(value: number) {
  if (value >= 1000) {
    const thousands = value / 1000;
    return `${ thousands % 1 ? thousands.toFixed(1) : thousands.toFixed(0) }K`;
  }
  return String(Number(value.toFixed(2)));
}

const HomeDailyChart = ({ title, description, unit, isLoading, items, wide }: Props) => {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const [ frameWidth, setFrameWidth ] = React.useState(600);
  const [ hover, setHover ] = React.useState<{ index: number; rect: DOMRect } | null>(null);
  const guide = useColorModeValue('rgba(14,30,25,0.35)', 'rgba(255,255,255,0.35)');
  const dotStroke = useColorModeValue('#ffffff', '#131716');
  const tipBg = useColorModeValue('#ffffff', '#131716');
  const tipBorder = useColorModeValue('rgba(14,30,25,0.20)', 'rgba(255,255,255,0.18)');
  const tipShadow = useColorModeValue('0 20px 50px rgba(14,30,25,0.10)', '0 20px 50px rgba(0,0,0,0.45)');
  const points = (items ?? []).filter((item) => item.value !== null && item.value !== undefined);
  const values = points.map((item) => Number(item.value) || 0);
  const labels = points.map((item) => dayLabel(item.date));
  const last = values.length ? values[values.length - 1] : null;

  React.useEffect(() => {
    const node = frameRef.current;
    if (!node) {
      return;
    }
    const measure = () => {
      const next = Math.round(node.clientWidth);
      if (next > 0) {
        setFrameWidth(Math.max(320, next));
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const svg = React.useMemo(() => {
    if (values.length < 2) {
      return null;
    }
    const width = frameWidth;
    const height = wide ? Math.min(400, Math.max(240, Math.round(width * 200 / 600))) : 200;
    const left = wide ? 58 : 48;
    const right = 16;
    const top = wide ? 16 : 14;
    const bottom = wide ? 36 : 28;
    const labelSize = wide ? 13 : 11;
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
    const hits = values.map((value, index) => ({
      index,
      x: x(index),
      y: y(value),
    }));
    return { width, height, left, right, top, bottom, labelSize, slot, path, grid, axis, x, y, values, labels, hits };
  }, [ frameWidth, labels, values, wide ]);

  const showTip = React.useCallback((index: number, rect: DOMRect) => {
    setHover({ index, rect });
  }, []);

  const clearHover = React.useCallback(() => {
    setHover(null);
  }, []);

  return (
    <Box ref={ frameRef }>
      <Text as="h3" fontSize="0.98rem" fontWeight={ 600 } lineHeight="1.25" letterSpacing="-0.01em" _rtl={{ letterSpacing: 0 }}>{ title }</Text>
      <Text fontSize="13px" color="text.secondary" mt="2px">{ description }</Text>
      <Skeleton loading={ isLoading } mt="6px" display="block">
        <Text fontSize="1.4rem" fontWeight={ 600 } lineHeight="1.3">
          { last === null ? '—' : last.toLocaleString() }
          <Text as="span" fontSize="0.5em" fontWeight={ 500 } color="text.secondary" ms={ 2 }>{ unit }</Text>
        </Text>
      </Skeleton>
      { svg && (
        <Box position="relative" mt="6px" onMouseLeave={ clearHover }>
          <svg viewBox={ `0 0 ${ svg.width } ${ svg.height }` } width="100%" height="auto" role="img" style={{ display: 'block' }}>
            <style>{ '.hp-line,.hp-dot{opacity:0}.hp:hover .hp-line,.hp:hover .hp-dot{opacity:1}' }</style>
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
                  fontSize={ svg.labelSize }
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
                fontSize={ svg.labelSize }
                fontFamily="IBM Plex Mono, monospace"
              >
                { svg.labels[index] }
              </text>
            )) }
            { svg.hits.map((hit) => (
              <ChartHit
                key={ hit.index }
                index={ hit.index }
                x={ hit.x }
                y={ hit.y }
                slot={ svg.slot }
                top={ svg.top }
                plotBottom={ svg.height - svg.bottom }
                guide={ guide }
                dotStroke={ dotStroke }
                onHover={ showTip }
              />
            )) }
          </svg>
          { hover !== null && svg.labels[hover.index] !== undefined && (
            <ChartTip
              text={ `${ svg.labels[hover.index] }  ·  ${ svg.values[hover.index].toLocaleString('en-US', { maximumFractionDigits: 0 }) } ${ unit }` }
              anchor={ hover.rect }
              bg={ tipBg }
              border={ tipBorder }
              shadow={ tipShadow }
            />
          ) }
        </Box>
      ) }
    </Box>
  );
};

export default React.memo(HomeDailyChart);
