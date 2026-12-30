import { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import CoursesFilter from './CoursesFilter';
import CoursesListing from './CoursesListing';
import { INITIAL_FILTERS, type CourseFilters } from './type/filter';
import useDebounce from '../../hooks/useDebounce';

function CoursesListingLayout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get('search') ?? '';

  const [filters, setFilters] = useState<CourseFilters>(() => ({
    ...INITIAL_FILTERS,
    search: urlSearch,
  }));

  // 1. Track previous urlSearch to sync external URL changes (e.g., Back/Forward button) during render
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);
  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setFilters((prev) => (prev.search === urlSearch ? prev : { ...prev, search: urlSearch }));
  }

  const debouncedSearch = useDebounce(filters.search, 300);

  // 2. Sync debounced local typing -> URL
  useEffect(() => {
    const trimmed = debouncedSearch.trim();
    const currentUrlSearch = searchParams.get('search') ?? '';

    // Prevent redundant URL updates or overwriting external navigation while debounce settles
    if (trimmed === currentUrlSearch) return;
    if (filters.search.trim() !== trimmed) return;

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (trimmed) {
          next.set('search', trimmed);
        } else {
          next.delete('search');
        }
        return next;
      },
      { replace: true },
    );
  }, [debouncedSearch, filters.search, searchParams, setSearchParams]);

  // 3. Include the full `filters` object so all filter fields (sort, category, etc.) stay reactive
  const queryFilters = useMemo(
    () => ({ ...filters, search: debouncedSearch }),
    [filters, debouncedSearch],
  );

  const handleFilterChange = useCallback((newDraft: CourseFilters) => {
    setFilters(newDraft);
  }, []);

  return (
    <section className="courses-listing-layout">
      <div className="container courses-listing-layout-container">
        <CoursesFilter filters={filters} onChangeFilter={handleFilterChange} />
        <CoursesListing filters={queryFilters} onChangeFilter={handleFilterChange} />
      </div>
    </section>
  );
}

export default CoursesListingLayout;
