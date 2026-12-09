export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseType = 'Free' | 'Paid' | 'Subscription';
export type CourseBadge = 'Bestseller' | 'Popular' | 'Trending' | null;

export interface Courses {
  id: string;
  title: string;
  category: string;
  level: CourseLevel;
  type: CourseType;
  badge: CourseBadge;
  isBestseller: boolean;
  durationHours: number;
  enrolledCount: number;
  thumbnail: {
    src: string;
    alt: string;
  };
  instructor: {
    name: string;
    avatar: string;
  };
  metrics: {
    rating: number;
    reviewCount: number;
  };
  price: number;
  currency: string;
}
