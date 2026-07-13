import { Link } from "react-router";

function CourseCard({ course }) {
  return (
    <Link
      className="card"
      to={`/courses/${course.slug}`}
    >
      <h2>{course.title}</h2>

      <span className="badge">
        {course.category}
      </span>

      <p>{course.duration}</p>
    </Link>
  );
}

export default CourseCard;