import { useParams } from "react-router-dom";

import { courses } from "../data/courses";

import CourseCard from "../components/CourseCard";

function Category() {

  const { category } = useParams();

  const filteredCourses = courses.filter(
    (course) => course.category === category
  );

  return (
    <div className="container">

      <h1>{category} Courses</h1>

      <div className="course-grid">

        {filteredCourses.map((course) => (

          <CourseCard
            key={course.id}
            course={course}
          />

        ))}

      </div>

    </div>
  );
}

export default Category;