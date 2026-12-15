import { memo } from 'react';
import CourseCard from "../home/components/CourseCard";
import { useGetCoursesQuery } from "./services/courses";
import { Pagination } from "../../components/ui/Pagination/Pagination";
import type { CourseFilters } from "./type/filter"

interface CoursesListingProps {
  filters: CourseFilters;
}
function CoursesListing({ filters }: CoursesListingProps) {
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
          <select name="sort" className="form-control">
            <option value="newest">Newest</option>
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>
      <div className="course-grid">
        {isFetching && <span className="updating-badge">Updating courses...</span>}
        {Array.isArray(data) && data?.length > 0 ?
        data?.map((course) => (
          <CourseCard key={course.id} course={course} />
        )): <span className="updating-badge">No Course found!</span>}
      </div>

      <Pagination
        currentPage={1}
        totalPages={10}
        onPageChange={(page) => console.log("Page changed to:", page)}
      />
    </div>
  );
}

export default memo(CoursesListing);
