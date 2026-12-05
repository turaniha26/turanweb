// Shows "loading", "error" or "nothing yet" for a list, and the list itself when data is ready.
import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

/** Shared loading / error / empty handling for list queries. */
export function QueryState<T>({ query, children }: { query: UseQueryResult<T[]>; children: (items: T[]) => ReactNode }) {
  const { t } = useTranslation();
  if (query.isPending) return <p role="status">{t('loading')}</p>;
  if (query.isError) return <p role="alert">{t('error')}</p>;
  if (query.data.length === 0) return <p>{t('empty')}</p>;
  return <>{children(query.data)}</>;
}
