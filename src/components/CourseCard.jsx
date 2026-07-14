import { Link } from "react-router";

function CourseCard({ course }) {
  const badgeClass =
    course.category === "Beginner" ? "badge beginner" : "badge intermediate";

  return (
    <Link to={`/courses/${course.slug}`} className="course-card">
      <div className="card-top-row">
        <span className={badgeClass}>{course.category}</span>
      </div>
      <h3 className="card-title">{course.title}</h3>
      <span className="card-duration">{course.duration}</span>
    </Link>
  );
}

export default CourseCard;
