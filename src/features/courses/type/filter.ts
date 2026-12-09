export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';
export type CourseType = 'free' | 'paid';
export type CourseSortOption = 'newest' | 'popular' | 'price-low' | 'price-high';


export interface CourseFilters {
    search: string;
    category: string;
    levels: CourseLevel[];
    types: CourseType[];
}

export const INITIAL_FILTERS: CourseFilters = {
  search: '',
  category: '',
  levels: [],
  types: [],
};
