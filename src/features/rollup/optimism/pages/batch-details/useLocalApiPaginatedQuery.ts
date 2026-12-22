// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { NextPageParams, PaginationParams } from 'src/shared/pagination/types';

import type { Params as UseApiQueryParams } from 'src/api/hooks/useApiQuery';
import useApiQuery from 'src/api/hooks/useApiQuery';
import type { PaginatedResourceName, ResourcePayload } from 'src/api/resources';

interface Params<Resource extends PaginatedResourceName> {
  readonly resourceName: Resource;
  readonly pathParams?: UseApiQueryParams<Resource>['pathParams'];
  readonly queryParams?: UseApiQueryParams<Resource>['queryParams'];
  readonly options?: UseApiQueryParams<Resource>['queryOptions'];
  readonly resetKey?: string;
  readonly scrollRef?: React.RefObject<HTMLDivElement | null>;
}

function getNextPageParams(data: unknown): NextPageParams | undefined {
  if (!data || typeof data !== 'object' || !('next_page_params' in data)) {
    return;
  }

  return ((data as { next_page_params?: NextPageParams | null }).next_page_params ?? undefined);
}

function scrollListIntoView(scrollRef: React.RefObject<HTMLDivElement | null> | undefined) {
  scrollRef?.current?.scrollIntoView({ block: 'start' });
}

export default function useLocalApiPaginatedQuery<Resource extends PaginatedResourceName>({
  resourceName,
  pathParams,
  queryParams,
  options,
  resetKey,
  scrollRef,
}: Params<Resource>) {
  const [ page, setPage ] = React.useState(1);
  const [ cursor, setCursor ] = React.useState<NextPageParams>({});
  const cursorsRef = React.useRef<Record<number, NextPageParams>>({ '1': {} });

  React.useEffect(() => {
    setPage(1);
    setCursor({});
    cursorsRef.current = { '1': {} };
  }, [ resetKey ]);

  const resolvedQueryParams = React.useMemo(() => {
    const merged = { ...cursor, ...queryParams };
    return Object.keys(merged).length ? merged : undefined;
  }, [ cursor, queryParams ]);

  const queryResult = useApiQuery(resourceName, {
    pathParams,
    queryParams: resolvedQueryParams as UseApiQueryParams<Resource>['queryParams'],
    queryOptions: {
      staleTime: page === 1 ? 0 : Infinity,
      ...options,
    },
  });

  const nextPageParams = getNextPageParams(queryResult.data as ResourcePayload<Resource> | undefined);

  const onNextPageClick = React.useCallback(() => {
    if (!nextPageParams) {
      return;
    }

    cursorsRef.current[page] = cursor;
    cursorsRef.current[page + 1] = nextPageParams;
    setPage(page + 1);
    setCursor(nextPageParams);
    scrollListIntoView(scrollRef);
  }, [ cursor, nextPageParams, page, scrollRef ]);

  const onPrevPageClick = React.useCallback(() => {
    const previousPage = page - 1;
    const previousCursor = cursorsRef.current[previousPage] ?? {};

    if (previousPage <= 1) {
      setPage(1);
      setCursor({});
      cursorsRef.current = { '1': {} };
      scrollListIntoView(scrollRef);
      return;
    }

    setPage(previousPage);
    setCursor(previousCursor);
    scrollListIntoView(scrollRef);
  }, [ page, scrollRef ]);

  const resetPage = React.useCallback(() => {
    setPage(1);
    setCursor({});
    cursorsRef.current = { '1': {} };
    scrollListIntoView(scrollRef);
  }, [ scrollRef ]);

  const hasNextPage = Boolean(nextPageParams && Object.keys(nextPageParams).length > 0);
  const hasPages = page > 1;
  const isLoading = queryResult.isPlaceholderData || queryResult.isFetching;

  const pagination = React.useMemo<PaginationParams>(() => ({
    page,
    onNextPageClick,
    onPrevPageClick,
    resetPage,
    hasPages,
    hasNextPage,
    canGoBackwards: page > 1,
    isLoading,
    isVisible: hasPages || hasNextPage,
  }), [ hasNextPage, hasPages, isLoading, onNextPageClick, onPrevPageClick, page, resetPage ]);

  return {
    ...queryResult,
    pagination,
  };
}
