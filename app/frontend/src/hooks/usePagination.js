import { useMemo, useState } from 'react';

export const DEFAULT_PAGE_SIZE = 3;

/**
 * Gère la pagination côté client d'une liste filtrée.
 * Recale automatiquement la page courante si la liste rétrécit (filtre, suppression).
 */
export function usePagination(items = [], pageSize = DEFAULT_PAGE_SIZE) {
  const [rawPage, setRawPage] = useState(1);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const page = Math.min(Math.max(1, rawPage), totalPages);

  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  const setPage = (next) => {
    setRawPage((prev) => {
      const target = typeof next === 'function' ? next(Math.min(prev, totalPages)) : next;
      return Math.min(Math.max(1, target), totalPages);
    });
  };

  return {
    page,
    totalPages,
    totalItems,
    startItem,
    endItem,
    pageItems,
    setPage,
    resetPage: () => setRawPage(1),
  };
}
