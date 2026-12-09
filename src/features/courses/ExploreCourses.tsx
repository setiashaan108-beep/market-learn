import Input from '../../components/ui/Input';
import './Courses.css';

function ExploreCourses() {
  return (
    <section className="explore-courses" aria-label="Explore Courses section">
      <div className="container explore-courses-container">
        <h1 className="title">
          Explore Our <span className="highlighted-text">Courses</span>
        </h1>
        <p className="hero-description">
          Discover and enroll in courses that will help you enhance your skills and advance your
          career.
        </p>

        <div className="courses-search">
          <Input
            type="text"
            name="search-courses"
            placeholder="Search for courses..."
            className="header-search"
          />
          <button className="btn btn-primary">Search</button>
        </div>
      </div>
    </section>
  );
}

export default ExploreCourses;
