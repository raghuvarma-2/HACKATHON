import { useState } from "react";

function ManageCourses() {

  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "Java Programming",
      instructor: "John Smith",
      capacity: 50,
      seats: 25,
      fee: 20000,
      status: "ACTIVE"
    },
    {
      id: 2,
      name: "Python Programming",
      instructor: "David Kumar",
      capacity: 40,
      seats: 15,
      fee: 18000,
      status: "ACTIVE"
    },
    {
      id: 3,
      name: "Cloud Computing",
      instructor: "Sarah Wilson",
      capacity: 30,
      seats: 10,
      fee: 25000,
      status: "ACTIVE"
    }
  ]);

  const handleStatusChange = (id) => {

    setCourses(
      courses.map((course) =>
        course.id === id
          ? {
              ...course,
              status:
                course.status === "ACTIVE"
                  ? "INACTIVE"
                  : "ACTIVE"
            }
          : course
      )
    );
  };

  const handleDelete = (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) {
      return;
    }

    setCourses(
      courses.filter(
        (course) => course.id !== id
      )
    );
  };

  return (
    <div className="courses-page">

      <h1>Manage All Courses</h1>

      <div className="course-container">

        {courses.map((course) => (

          <div
            className="course-card"
            key={course.id}
          >

            <h2>{course.name}</h2>

            <p>
              <strong>Instructor:</strong>{" "}
              {course.instructor}
            </p>

            <p>
              <strong>Capacity:</strong>{" "}
              {course.capacity}
            </p>

            <p>
              <strong>Available Seats:</strong>{" "}
              {course.seats}
            </p>

            <p>
              <strong>Fee:</strong>{" "}
              ₹{course.fee}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {course.status}
            </p>

            <div className="course-actions">

              <button
                onClick={() =>
                  handleStatusChange(course.id)
                }
              >
                {course.status === "ACTIVE"
                  ? "Deactivate"
                  : "Activate"}
              </button>

              <button
                onClick={() =>
                  handleDelete(course.id)
                }
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ManageCourses;