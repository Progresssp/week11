import { useNavigate, useParams } from "react-router-dom";
import { courses } from "../data/courses";

function CourseDetail() {
  const { slug } = useParams();

  const navigate = useNavigate();

  const course = courses.find(
    (item) => item.slug === slug
  );

  if (!course) {
    return (
      <div className="container">
        <h1>Course Not Found</h1>
      </div>
    );
  }

  return (
    <div className="container">

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1>{course.title}</h1>

      <p>
        <strong>Category:</strong>{" "}
        {course.category}
      </p>

      <p>
        <strong>Duration:</strong>{" "}
        {course.duration}
      </p>

      <p>{course.description}</p>

      <h2>Topics Covered</h2>

      <ul>
        {course.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </div>
  );
}

export default CourseDetail;