import { useParams } from "react-router";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

function Category() {
  const { category } = useParams();

  const filteredCourses = courses.filter(
    (course) => course.category.toLowerCase() === category.toLowerCase()
  );

  // Capitalize whatever came in through the URL so /category/beginner
  // and /category/Beginner both render a clean heading.
  const displayCategory =
    category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

  return (
    <>
      <header className="page-header">
        <p className="eyebrow">Drawer — {displayCategory}</p>
        <h1>{displayCategory} Courses</h1>
        <p>
          {filteredCourses.length} course
          {filteredCourses.length !== 1 ? "s" : ""} filed under {displayCategory}.
        </p>
      </header>

      {filteredCourses.length > 0 ? (
        <div className="card-grid">
          {filteredCourses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      ) : (
        <p className="empty-state">
          Nothing filed under "{category}" yet. Try Beginner or Intermediate.
        </p>
      )}
    </>
  );
}

export default Category;
