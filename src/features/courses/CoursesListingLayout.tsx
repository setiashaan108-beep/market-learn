import { useState, useMemo } from 'react';
import CoursesFilter from './CoursesFilter';
import CoursesListing from './CoursesListing';
import { INITIAL_FILTERS, type CourseFilters } from "./type/filter";
import useDebounce from "../../hooks/useDebounce";

function CoursesListingLayout() {
  const [filters, setFilters ] = useState<CourseFilters>(INITIAL_FILTERS );
  const debouncedSearch = useDebounce(filters.search, 500);

  const queryFilters = useMemo(
    () => ({ ...filters, search: debouncedSearch }),
    [debouncedSearch]
  );

  const handleFilterChange = (newDraft: CourseFilters) => {
    setFilters(newDraft);
  }

  return (
    <section className="courses-listing-layout">
      <div className="container courses-listing-layout-container">
        <CoursesFilter 
          filters={filters} 
          onChangeFilter={handleFilterChange}
        />
        <CoursesListing 
          filters={queryFilters}
        />
      </div>
    </section>
  );
}

export default CoursesListingLayout;
