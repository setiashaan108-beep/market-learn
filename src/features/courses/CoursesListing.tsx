import { memo } from 'react';
import type { ChangeEvent } from 'react';
import CourseCard from '../home/components/CourseCard';
import { useGetCoursesQuery } from './services/courses';
import { Pagination } from '../../components/ui/Pagination/Pagination';
import type { CourseFilters } from './type/filter';
import type { CourseSortOption } from './type/filter';

interface CoursesListingProps {
  filters: CourseFilters;
  onChangeFilter: (newFilters: CourseFilters) => void;
}

function CoursesListing({ filters, onChangeFilter }: CoursesListingProps) {
  const { data, isLoading, isError, error, isFetching } = useGetCoursesQuery(filters);
  if (isLoading) {
    return (
      <div className="status-container" aria-live="polite">
        <p>Loading courses...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="status-container error" aria-live="assertive">
        <p>Failed to load courses. Please try again later.</p>
        <small>
          {' '}
          {error && typeof error === 'object' && 'message' in error
            ? String((error as Record<string, unknown>).message)
            : JSON.stringify(error)}
        </small>
      </div>
    );
  }

  return (
    <div className="courses-listing">
      <div className="summary-sort-bar">
        <p>Showing 10 of 100 courses</p>
        <div className="sort-dropdown">
          <legend>Sort by</legend>
          <select
            name="sort"
            className="form-control"
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              onChangeFilter({ ...filters, sort: e.target.value as CourseSortOption })
            }
          >
            <option value="newest">Newest</option>
            <option value="rating">Most Popular</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>
      <div className="course-grid">
        {isFetching && <span className="updating-badge">Updating courses...</span>}
        {Array.isArray(data) && data?.length > 0 ? (
          data?.map((course, index) => (
            <CourseCard key={course.id} course={course} isAboveFold={index === 0} />
          ))
        ) : (
          <span className="updating-badge">No Course found!</span>
        )}
      </div>

      <Pagination
        currentPage={1}
        totalPages={10}
        onPageChange={(page: any) => console.log('Page changed to:', page)}
      />
    </div>
  );
}

export default memo(CoursesListing);
