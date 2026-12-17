export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';
export type CourseType = 'free' | 'paid';
export type CourseSortOption = 'newest' | 'price_asc' | 'price_desc' | 'rating';

export interface CourseFilters {
    search: string;
    category: string;
    levels: CourseLevel[];
    types: CourseType[];
    sort: CourseSortOption;
}

export const INITIAL_FILTERS: CourseFilters = {
  search: '',
  category: '',
  levels: [],
  types: [],
  sort: 'newest'
};
