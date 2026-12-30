// src/components/Pagination/getPaginationItems.ts
export type PageItem = number | 'ellipsis-prev' | 'ellipsis-next';

export function getPaginationItems(
  currentPage: number,
  totalPages: number,
  siblingCount = 1,
): PageItem[] {
  if (totalPages <= 1) return totalPages === 1 ? [1] : [];

  const items: PageItem[] = [1];
  const leftSibling = Math.max(2, currentPage - siblingCount);
  const rightSibling = Math.min(totalPages - 1, currentPage + siblingCount);

  if (leftSibling > 2) {
    items.push('ellipsis-prev');
  }

  for (let page = leftSibling; page <= rightSibling; page++) {
    items.push(page);
  }

  if (rightSibling < totalPages - 1) {
    items.push('ellipsis-next');
  }

  if (totalPages > 1) {
    items.push(totalPages);
  }

  return items;
}
