import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="course-card">

      <h2>{course.name}</h2>

      <p>
        Instructor: {course.instructor}
      </p>

      <p>
        Fee: ₹{course.fee}
      </p>

      <p>
        Available Seats: {course.seats}
      </p>

      <p>
        Enrollment Deadline: {course.deadline}
      </p>

      <Link to={`/courses/${course.id}`}>
        View Details
      </Link>

    </div>
  );
}

export default CourseCard;
