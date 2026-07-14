import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

function Home() {
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">Drawer 01 — Full Index</p>
        <h1>Every course, one drawer.</h1>
        <p>
          Browse the full catalog below, or use the nav to jump straight to
          Beginner or Intermediate courses. Pull any card to see the full
          entry.
        </p>
      </header>

      <div className="card-grid">
        {courses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </>
  );
}

export default Home;
