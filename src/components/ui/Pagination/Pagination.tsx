import { getPaginationItems } from './getPaginationItems';
import './Pagination.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (currentPage: number) => void;
  siblingCount: number;
  disabled: boolean;
  className: string;
}
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  disabled = false,
  className = '',
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const items = getPaginationItems(currentPage, totalPages, siblingCount);
  const isPrevDisabled = disabled || currentPage <= 1;
  const isNextDisabled = disabled || currentPage >= totalPages;

  return (
    <nav className={`pagination ${className}`.trim()} aria-label="Pagination">
      <button
        type="button"
        className="pagination-btn pagination-nav"
        disabled={isPrevDisabled}
        aria-label="Previous page"
        onClick={() => onPageChange(currentPage - 1)}
      >
        &laquo;
      </button>

      <ul className="pagination-list">
        {items.map((item) => {
          if (typeof item === 'string') {
            return (
              <li key={item} className="pagination-ellipsis" aria-hidden="true">
                &hellip;
              </li>
            );
          }

          const isCurrent = item === currentPage;

          return (
            <li key={item}>
              <button
                type="button"
                className={`pagination-btn ${isCurrent ? 'is-active' : ''}`.trim()}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={`Page ${item}`}
                disabled={disabled}
                onClick={() => onPageChange(item)}
              >
                {item}
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className="pagination-btn pagination-nav"
        disabled={isNextDisabled}
        aria-label="Next page"
        onClick={() => onPageChange(currentPage + 1)}
      >
        &raquo;
      </button>
    </nav>
  );
}
