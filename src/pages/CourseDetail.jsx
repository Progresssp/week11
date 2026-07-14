import { useParams, useNavigate, Link } from "react-router";
import { courses } from "../data/courses";

function CourseDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => c.slug === slug);

  if (!course) {
    return (
      <div className="not-found">
        <p className="eyebrow">Card Not Filed</p>
        <div className="stamp">NOT FOUND</div>
        <p>
          There's no course card under "{slug}". It may have been pulled from
          the drawer, or the reference number is off.
        </p>
        <Link to="/" className="back-button">
          Back to full index
        </Link>
      </div>
    );
  }

  const badgeClass =
    course.category === "Beginner" ? "badge beginner" : "badge intermediate";

  return (
    <>
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <article className="detail-card">
        <div className="detail-meta-row">
          <span className={badgeClass}>{course.category}</span>
          <span className="detail-duration">{course.duration}</span>
        </div>

        <h1>{course.title}</h1>
        <p className="detail-description">{course.description}</p>

        <h2>Topics Covered</h2>
        <ul className="topics-list">
          {course.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </article>
    </>
  );
}

export default CourseDetail;
