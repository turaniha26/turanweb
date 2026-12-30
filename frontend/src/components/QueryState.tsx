// Shows "loading", "error" or "nothing yet" for a list, and the list itself when data is ready.
import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useT } from '../lib/i18n/useT';

/** Shared loading / error / empty handling for list queries. empty="show": the page draws its own empty state. */
export function QueryState<T>({ query, empty = 'message', children }: { query: UseQueryResult<T[]>; empty?: 'message' | 'show'; children: (items: T[]) => ReactNode }) {
  const t = useT();
  if (query.isPending) return <p role="status">{t('loading')}</p>;
  if (query.isError) return <p role="alert">{t('error')}</p>;
  if (query.data.length === 0 && empty === 'message') return <p>{t('empty')}</p>;
  return <>{children(query.data)}</>;
}
