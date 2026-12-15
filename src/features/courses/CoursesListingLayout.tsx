import { useState, useMemo, useEffect } from 'react';
import CoursesFilter from './CoursesFilter';
import CoursesListing from './CoursesListing';
import { INITIAL_FILTERS, type CourseFilters } from "./type/filter";
import useDebounce from "../../hooks/useDebounce";
import { useSearchParams } from 'react-router-dom';

function CoursesListingLayout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get('search') ?? '';
  
  const [filters, setFilters ] = useState<CourseFilters>(() => ({ 
    ...INITIAL_FILTERS,
    search: urlSearch
  }));

  const debouncedSearch = useDebounce(filters.search, 300);

  useEffect(() => {
    setFilters((prev) => (prev.search === urlSearch ? prev : { ...prev, search: urlSearch }));
  }, [urlSearch]);

  useEffect(() => {
    console.log('filters.search:', filters.search, 'debouncedSearch:', debouncedSearch);
    const trimmed = debouncedSearch.trim();
    setSearchParams((prev) => {
       const next = new URLSearchParams(prev);
       if(trimmed) {
         next.set('search', trimmed)
       } else {
        next.delete('search')
       }
       return next;
    }, { replace: true })

  }, [debouncedSearch, filters.search, searchParams])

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
