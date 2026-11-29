import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle,
  Clock,
  GraduationCap,
  Search,
  Star,
  Users
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";

function MyCourses() {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const courses = [
    {
      id: 1,
      name: "Java Programming",
      instructor: "John Smith",
      category: "Programming",
      progress: 75,
      completedLessons: 18,
      totalLessons: 24,
      rating: 4.8,
      deadline: "30 September 2026",
      nextLesson: "Collections Framework",
      status: "IN PROGRESS"
    },
    {
      id: 3,
      name: "Cloud Computing",
      instructor: "Sarah Wilson",
      category: "Cloud",
      progress: 45,
      completedLessons: 12,
      totalLessons: 27,
      rating: 4.9,
      deadline: "28 September 2026",
      nextLesson: "Cloud Storage",
      status: "IN PROGRESS"
    },
    {
      id: 4,
      name: "DevOps Engineering",
      instructor: "Michael Brown",
      category: "DevOps",
      progress: 25,
      completedLessons: 6,
      totalLessons: 24,
      rating: 4.8,
      deadline: "20 September 2026",
      nextLesson: "Docker Fundamentals",
      status: "IN PROGRESS"
    },
    {
      id: 5,
      name: "Web Development",
      instructor: "Emily Johnson",
      category: "Web",
      progress: 100,
      completedLessons: 30,
      totalLessons: 30,
      rating: 4.7,
      deadline: "Completed",
      nextLesson: "Course Completed",
      status: "COMPLETED"
    }
  ];

  const filteredCourses = courses.filter((course) => {

    const matchesSearch =
      course.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      course.instructor
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "ALL" ||
      course.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="my-courses-page">

      {/* HEADER */}

      <section className="my-courses-header">

        <div>

          <span className="page-label">
            STUDENT LEARNING
          </span>

          <h1>
            My Courses
          </h1>

          <p>
            Track your enrolled courses and continue
            your learning journey.
          </p>

        </div>

        <Link
          to="/courses"
          className="browse-courses-button"
        >
          Explore Courses
          <ArrowRight size={17} />
        </Link>

      </section>


      {/* STATISTICS */}

      <section className="my-course-stats">

        <div className="my-course-stat">

          <div className="my-course-stat-icon blue">
            <BookOpen size={21} />
          </div>

          <div>

            <span>
              Total Courses
            </span>

            <strong>
              4
            </strong>

          </div>

        </div>


        <div className="my-course-stat">

          <div className="my-course-stat-icon green">
            <Clock size={21} />
          </div>

          <div>

            <span>
              In Progress
            </span>

            <strong>
              3
            </strong>

          </div>

        </div>


        <div className="my-course-stat">

          <div className="my-course-stat-icon purple">
            <CheckCircle size={21} />
          </div>

          <div>

            <span>
              Completed
            </span>

            <strong>
              1
            </strong>

          </div>

        </div>


        <div className="my-course-stat">

          <div className="my-course-stat-icon orange">
            <GraduationCap size={21} />
          </div>

          <div>

            <span>
              Average Progress
            </span>

            <strong>
              61%
            </strong>

          </div>

        </div>

      </section>


      {/* SEARCH + FILTER */}

      <section className="my-course-tools">

        <div className="my-course-search">

          <Search size={19} />

          <input
            type="text"
            placeholder="Search my courses..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>


        <div className="my-course-filters">

          <button
            className={
              filter === "ALL"
                ? "active"
                : ""
            }
            onClick={() =>
              setFilter("ALL")
            }
          >
            All
          </button>

          <button
            className={
              filter === "IN PROGRESS"
                ? "active"
                : ""
            }
            onClick={() =>
              setFilter("IN PROGRESS")
            }
          >
            In Progress
          </button>

          <button
            className={
              filter === "COMPLETED"
                ? "active"
                : ""
            }
            onClick={() =>
              setFilter("COMPLETED")
            }
          >
            Completed
          </button>

        </div>

      </section>


      {/* COURSE LIST */}

      <section className="my-course-list">

        {filteredCourses.length === 0 ? (

          <div className="my-courses-empty">

            <BookOpen size={45} />

            <h2>
              No Courses Found
            </h2>

            <p>
              Try another search or filter.
            </p>

            <Link to="/courses">
              Explore Courses
              <ArrowRight size={16} />
            </Link>

          </div>

        ) : (

          filteredCourses.map((course) => (

            <article
              className="my-course-card"
              key={course.id}
            >

              {/* COURSE ICON */}

              <div className="my-course-icon">
                <GraduationCap size={30} />
              </div>


              {/* COURSE MAIN */}

              <div className="my-course-main">

                <div className="my-course-title-row">

                  <div>

                    <div className="my-course-category">
                      {course.category}
                    </div>

                    <h2>
                      {course.name}
                    </h2>

                    <p>
                      By {course.instructor}
                    </p>

                  </div>


                  <span
                    className={
                      course.status === "COMPLETED"
                        ? "course-status completed"
                        : "course-status"
                    }
                  >
                    {course.status}
                  </span>

                </div>


                {/* PROGRESS */}

                <div className="my-course-progress-header">

                  <span>
                    Course Progress
                  </span>

                  <strong>
                    {course.progress}%
                  </strong>

                </div>

                <div className="my-course-progress">

                  <div
                    style={{
                      width: `${course.progress}%`
                    }}
                  />

                </div>


                {/* COURSE INFORMATION */}

                <div className="my-course-information">

                  <div>

                    <BookOpen size={16} />

                    <span>
                      {course.completedLessons}/
                      {course.totalLessons} lessons
                    </span>

                  </div>


                  <div>

                    <CalendarDays size={16} />

                    <span>
                      {course.deadline}
                    </span>

                  </div>


                  <div>

                    <Star
                      size={16}
                      fill="currentColor"
                    />

                    <span>
                      {course.rating}
                    </span>

                  </div>

                </div>


                {/* NEXT LESSON */}

                <div className="next-lesson">

                  <div>

                    <span>
                      NEXT LESSON
                    </span>

                    <strong>
                      {course.nextLesson}
                    </strong>

                  </div>

                  {course.status !== "COMPLETED" && (
                    <span className="lesson-progress">
                      Continue learning
                    </span>
                  )}

                </div>

              </div>


              {/* ACTION */}

              <div className="my-course-action">

                {course.status === "COMPLETED" ? (

                  <Link
                    to={`/courses/${course.id}`}
                    className="view-course-button"
                  >
                    View Course
                    <ArrowRight size={16} />
                  </Link>

                ) : (

                  <Link
                    to={`/courses/${course.id}`}
                    className="continue-learning-button"
                  >
                    Continue Learning
                    <ArrowRight size={16} />
                  </Link>

                )}

              </div>

            </article>

          ))

        )}

      </section>

    </main>
  );
}

export default MyCourses;