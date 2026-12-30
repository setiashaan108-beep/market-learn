import './PageSkelton.css';

interface PageSkeletonProps {
  cardCount?: number;
}

export function PageSkeleton({ cardCount = 6 }: PageSkeletonProps) {
  return (
    <div className="page-skeleton" role="status" aria-busy="true" aria-label="Loading page content">
      {/* Header placeholder */}
      <div className="page-skeleton__header">
        <div className="page-skeleton__title skeleton-pulse" />
        <div className="page-skeleton__subtitle skeleton-pulse" />
      </div>

      {/* Content card grid placeholder */}
      <div className="page-skeleton__grid">
        {Array.from({ length: cardCount }).map((_, index) => (
          <div key={index} className="page-skeleton__card">
            <div className="page-skeleton__thumbnail skeleton-pulse" />
            <div className="page-skeleton__line page-skeleton__line--title skeleton-pulse" />
            <div className="page-skeleton__line skeleton-pulse" />
            <div className="page-skeleton__line page-skeleton__line--short skeleton-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
