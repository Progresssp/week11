import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

function Home() {
  return (
    <div className="container">
      <h1>Course Catalog</h1>

      <p>
        Learn web development from beginner to intermediate with our curated
        courses.
      </p>

      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;