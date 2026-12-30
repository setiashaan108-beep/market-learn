import type { ChangeEvent } from 'react';
import Input from '../../components/ui/Input';
import type { CourseFilters } from './type/filter';

interface CoursesFilterProps {
  filters: CourseFilters;
  onChangeFilter: (newFilters: CourseFilters) => void;
}
function CoursesFilter({ filters, onChangeFilter }: CoursesFilterProps) {
  return (
    <aside className="courses-filter" aria-label="Course filters">
      <form className="filter-form" onSubmit={(e) => e.preventDefault()}>
        <div className="filter-heading">
          <h3>Filter Courses</h3>
          <button type="button" className="btn btn-secondary">
            Clear All
          </button>
        </div>

        <div className="form-group search-group">
          <Input
            type="text"
            name="filter-courses"
            placeholder="Search for courses..."
            className="form-control"
            label="Search"
            value={filters.search}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onChangeFilter({ ...filters, search: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select className="form-control" name="category" id="category">
            <option value="">All Categories</option>
            <option value="web-development">Web Development</option>
            <option value="data-science">Data Science</option>
          </select>
        </div>

        <fieldset className="form-group filter-group">
          <legend className="form-label">Level</legend>
          <ul className="filter-options">
            <li>
              <input type="checkbox" id="beginner" name="level" value="beginner" />
              <label htmlFor="beginner">Beginner</label>
            </li>
            <li>
              <input type="checkbox" id="intermediate" name="level" value="intermediate" />
              <label htmlFor="intermediate">Intermediate</label>
            </li>
            <li>
              <input type="checkbox" id="advanced" name="level" value="advanced" />
              <label htmlFor="advanced">Advanced</label>
            </li>
          </ul>
        </fieldset>

        <fieldset className="form-group filter-group">
          <legend className="form-label">Type</legend>
          <ul className="filter-options">
            <li>
              <input type="checkbox" id="free" name="type" value="free" />
              <label htmlFor="free">Free</label>
            </li>
            <li>
              <input type="checkbox" id="paid" name="type" value="paid" />
              <label htmlFor="paid">Paid</label>
            </li>
          </ul>
        </fieldset>

        <div className="filter-actions">
          <button type="submit" className="btn btn-primary">
            Apply Filters
          </button>
          <button type="button" className="btn btn-secondary">
            Reset
          </button>
        </div>
      </form>
    </aside>
  );
}

export default CoursesFilter;
