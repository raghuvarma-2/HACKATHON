import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle,
  Clock,
  GraduationCap,
  Star,
  Users
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

function CourseDetails() {

  const { id } = useParams();

  const courses = [
    {
      id: 1,
      name: "Java Programming",
      category: "PROGRAMMING",
      instructor: "John Smith",
      rating: 4.8,
      students: 125,
      duration: "8 Weeks",
      level: "Beginner to Intermediate",
      fee: 20000,
      capacity: 50,
      seats: 25,
      deadline: "30 September 2026",
      description:
        "Learn Java programming from the fundamentals to object-oriented programming. This course provides a strong foundation in Java and prepares students to build practical applications.",
      topics: [
        "Java Fundamentals",
        "Object-Oriented Programming",
        "Exception Handling",
        "Collections Framework",
        "File Handling",
        "Database Connectivity"
      ]
    },
    {
      id: 2,
      name: "Python Programming",
      category: "PROGRAMMING",
      instructor: "David Kumar",
      rating: 4.7,
      students: 110,
      duration: "7 Weeks",
      level: "Beginner",
      fee: 18000,
      capacity: 40,
      seats: 15,
      deadline: "25 September 2026",
      description:
        "Build a strong foundation in Python programming and learn how to develop practical applications using modern Python concepts.",
      topics: [
        "Python Basics",
        "Functions",
        "Object-Oriented Programming",
        "File Handling",
        "Modules",
        "Database Connectivity"
      ]
    },
    {
      id: 3,
      name: "Cloud Computing",
      category: "CLOUD",
      instructor: "Sarah Wilson",
      rating: 4.9,
      students: 95,
      duration: "10 Weeks",
      level: "Intermediate",
      fee: 25000,
      capacity: 30,
      seats: 10,
      deadline: "28 September 2026",
      description:
        "Understand cloud computing concepts including virtualization, storage, networking, cloud services and modern cloud architectures.",
      topics: [
        "Cloud Fundamentals",
        "Virtualization",
        "Cloud Storage",
        "Cloud Networking",
        "AWS and Azure Basics",
        "Cloud Security"
      ]
    }
  ];

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return (
      <main className="details-page">

        <div className="course-not-found">

          <BookOpen size={50} />

          <h1>
            Course Not Found
          </h1>

          <p>
            The course you are looking for
            does not exist.
          </p>

          <Link to="/courses">
            <ArrowLeft size={17} />
            Back to Courses
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="course-details-page">

      <Link
        to="/courses"
        className="back-courses"
      >
        <ArrowLeft size={17} />
        Back to Courses
      </Link>

      <section className="course-details-hero">

        <div className="details-hero-left">

          <div className="details-category">
            <BookOpen size={16} />
            {course.category}
          </div>

          <h1>
            {course.name}
          </h1>

          <p>
            {course.description}
          </p>

          <div className="details-rating">

            <Star
              size={18}
              fill="currentColor"
            />

            <strong>
              {course.rating}
            </strong>

            <span>
              ({course.students} students)
            </span>

          </div>

          <div className="details-instructor">

            <div className="instructor-avatar">
              {course.instructor.charAt(0)}
            </div>

            <div>
              <span>
                Instructor
              </span>

              <strong>
                {course.instructor}
              </strong>
            </div>

          </div>

        </div>

        <div className="enrollment-card">

          <div className="enrollment-card-icon">
            <GraduationCap size={32} />
          </div>

          <span className="enrollment-label">
            COURSE FEE
          </span>

          <strong className="enrollment-price">
            ₹{course.fee.toLocaleString("en-IN")}
          </strong>

          <div className="enrollment-info">

            <div>
              <Users size={17} />
              <span>
                {course.seats} seats available
              </span>
            </div>

            <div>
              <CalendarDays size={17} />
              <span>
                Deadline: {course.deadline}
              </span>
            </div>

          </div>

          <Link
            to={`/enrollment/${course.id}`}
            className="enroll-button"
          >
            Enroll Now
            <ArrowRight size={18} />
          </Link>

          <small>
            Secure enrollment and payment
          </small>

        </div>

      </section>

      <section className="course-information">

        <div className="course-main-information">

          <h2>
            About This Course
          </h2>

          <p>
            {course.description}
          </p>

          <h2 className="topics-title">
            What You'll Learn
          </h2>

          <div className="topics-grid">

            {course.topics.map(
              (topic, index) => (

                <div
                  className="topic-item"
                  key={index}
                >

                  <CheckCircle size={19} />

                  <span>
                    {topic}
                  </span>

                </div>

              )
            )}

          </div>

        </div>

        <aside className="course-facts">

          <h3>
            Course Information
          </h3>

          <div className="fact">

            <Clock size={18} />

            <div>
              <span>
                Duration
              </span>

              <strong>
                {course.duration}
              </strong>
            </div>

          </div>

          <div className="fact">

            <GraduationCap size={18} />

            <div>
              <span>
                Level
              </span>

              <strong>
                {course.level}
              </strong>
            </div>

          </div>

          <div className="fact">

            <Users size={18} />

            <div>
              <span>
                Capacity
              </span>

              <strong>
                {course.capacity} Students
              </strong>
            </div>

          </div>

          <div className="fact">

            <BookOpen size={18} />

            <div>
              <span>
                Available Seats
              </span>

              <strong>
                {course.seats}
              </strong>
            </div>

          </div>

        </aside>

      </section>

    </main>
  );
}

export default CourseDetails;