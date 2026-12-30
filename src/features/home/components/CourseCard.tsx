import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import type { Course } from '../types/course';
import fallback250 from '../assets/fallback-course-250.webp';
import fallback500 from '../assets/fallback-course-500.webp';
import './Course.css';

function CourseCard({ course, isAboveFold }: { course: Course; isAboveFold?: boolean }) {
  return (
    <article className="ui-card ui-card--bordered">
      <img
        className="courses-item-image"
        src={course.thumbnail?.src || fallback250}
        srcSet={!course.thumbnail?.src ? `${fallback250} 250w, ${fallback500} 500w` : undefined}
        sizes="(max-width: 600px) 250px, 500px"
        alt={course.title}
        width={250}
        height={180}
        loading={isAboveFold ? 'eager' : 'lazy'}
        decoding={isAboveFold ? 'sync' : 'async'}
        fetchPriority={isAboveFold ? 'high' : 'auto'}
      />
      <div className="courses-item-body">
        <h2 className="courses-item-title">
          <Link to={`/courses/${course.id}`} className="courses-link">
            {course.title}
          </Link>
        </h2>
        <div className="course-instructor">
          <img
            src={course.instructor?.avatar}
            alt={course.instructor?.name}
            loading="lazy"
            decoding="async"
            className="course-instructor-img"
          />
          <span className="instructor-name">{course.instructor?.name}</span>
        </div>
        <footer className="course-footer">
          <div className="course-rating">
            <FaStar color={'#ffc107'} />
            <small>
              {course.metrics?.rating} ({course.metrics?.reviewCount / 1000}K students)
            </small>
          </div>
          <strong>
            {course.currency} {course.price}
          </strong>
        </footer>
      </div>
    </article>
  );
}

export default CourseCard;
