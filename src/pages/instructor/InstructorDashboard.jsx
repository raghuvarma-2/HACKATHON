import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle,
  DollarSign,
  GraduationCap,
  Plus,
  Star,
  TrendingUp,
  Users
} from "lucide-react";

import { Link } from "react-router-dom";

function InstructorDashboard() {

  const courses = [
    {
      id: 1,
      name: "Java Programming",
      students: 125,
      progress: 78,
      rating: 4.8,
      revenue: 250000,
      status: "ACTIVE"
    },
    {
      id: 2,
      name: "Python Programming",
      students: 110,
      progress: 65,
      rating: 4.7,
      revenue: 198000,
      status: "ACTIVE"
    },
    {
      id: 3,
      name: "Advanced Web Development",
      students: 85,
      progress: 52,
      rating: 4.9,
      revenue: 170000,
      status: "ACTIVE"
    }
  ];

  return (
    <main className="instructor-dashboard">

      {/* HEADER */}

      <section className="instructor-welcome">

        <div>

          <span className="dashboard-label">
            INSTRUCTOR PORTAL
          </span>

          <h1>
            Welcome back, Instructor! 👋
          </h1>

          <p>
            Manage your courses, students and
            teaching activities from one place.
          </p>

        </div>


        <div className="instructor-header-actions">

          <Link
            to="/instructor/courses"
            className="instructor-secondary-button"
          >
            Manage Courses
          </Link>

          <Link
            to="/instructor/create-course"
            className="instructor-primary-button"
          >
            <Plus size={17} />
            Create Course
          </Link>

        </div>

      </section>


      {/* STATISTICS */}

      <section className="instructor-stats">

        <div className="instructor-stat-card">

          <div className="instructor-stat-icon blue">
            <BookOpen size={22} />
          </div>

          <div>

            <span>
              Total Courses
            </span>

            <strong>
              3
            </strong>

            <small>
              Active courses
            </small>

          </div>

        </div>


        <div className="instructor-stat-card">

          <div className="instructor-stat-icon green">
            <Users size={22} />
          </div>

          <div>

            <span>
              Total Students
            </span>

            <strong>
              320
            </strong>

            <small>
              +12 this month
            </small>

          </div>

        </div>


        <div className="instructor-stat-card">

          <div className="instructor-stat-icon purple">
            <DollarSign size={22} />
          </div>

          <div>

            <span>
              Total Revenue
            </span>

            <strong>
              ₹6.18L
            </strong>

            <small>
              +8.4% this month
            </small>

          </div>

        </div>


        <div className="instructor-stat-card">

          <div className="instructor-stat-icon orange">
            <Star
              size={22}
              fill="currentColor"
            />
          </div>

          <div>

            <span>
              Average Rating
            </span>

            <strong>
              4.8
            </strong>

            <small>
              Excellent rating
            </small>

          </div>

        </div>

      </section>


      {/* MAIN CONTENT */}

      <section className="instructor-main-grid">

        {/* COURSE PERFORMANCE */}

        <div className="instructor-panel">

          <div className="instructor-panel-heading">

            <div>

              <h2>
                Course Performance
              </h2>

              <p>
                Monitor your courses and student activity.
              </p>

            </div>

            <Link to="/instructor/courses">
              View All
              <ArrowRight size={15} />
            </Link>

          </div>


          <div className="instructor-course-list">

            {courses.map((course) => (

              <div
                className="instructor-course-item"
                key={course.id}
              >

                <div className="instructor-course-icon">
                  <GraduationCap size={24} />
                </div>


                <div className="instructor-course-content">

                  <div className="instructor-course-title">

                    <div>

                      <h3>
                        {course.name}
                      </h3>

                      <span>
                        {course.students} students
                      </span>

                    </div>

                    <strong>
                      {course.rating} ⭐
                    </strong>

                  </div>


                  <div className="instructor-course-progress">

                    <div
                      style={{
                        width: `${course.progress}%`
                      }}
                    />

                  </div>


                  <div className="instructor-course-meta">

                    <span>
                      {course.progress}% completion
                    </span>

                    <span>
                      ₹{course.revenue.toLocaleString("en-IN")}
                    </span>

                  </div>

                </div>


                <span className="instructor-active-status">
                  {course.status}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* RIGHT COLUMN */}

        <div className="instructor-right-column">

          {/* QUICK ACTIONS */}

          <div className="instructor-panel">

            <div className="instructor-panel-heading">

              <div>

                <h2>
                  Quick Actions
                </h2>

                <p>
                  Manage your teaching
                </p>

              </div>

            </div>


            <div className="instructor-quick-actions">

              <Link
                to="/instructor/create-course"
              >

                <div className="quick-action-icon blue">
                  <Plus size={19} />
                </div>

                <span>
                  Create New Course
                </span>

                <ArrowRight size={15} />

              </Link>


              <Link
                to="/instructor/courses"
              >

                <div className="quick-action-icon purple">
                  <BookOpen size={19} />
                </div>

                <span>
                  Manage Courses
                </span>

                <ArrowRight size={15} />

              </Link>

            </div>

          </div>


          {/* RECENT ENROLLMENTS */}

          <div className="instructor-panel">

            <div className="instructor-panel-heading">

              <div>

                <h2>
                  Recent Enrollments
                </h2>

                <p>
                  Latest student activity
                </p>

              </div>

              <Users size={20} />

            </div>


            <div className="recent-enrollment-list">

              <div className="recent-enrollment">

                <div className="student-avatar">
                  A
                </div>

                <div>

                  <strong>
                    Ananya Rao
                  </strong>

                  <span>
                    Java Programming
                  </span>

                </div>

                <CheckCircle
                  size={17}
                />

              </div>


              <div className="recent-enrollment">

                <div className="student-avatar">
                  R
                </div>

                <div>

                  <strong>
                    Rahul Kumar
                  </strong>

                  <span>
                    Python Programming
                  </span>

                </div>

                <CheckCircle
                  size={17}
                />

              </div>


              <div className="recent-enrollment">

                <div className="student-avatar">
                  S
                </div>

                <div>

                  <strong>
                    Sneha Patel
                  </strong>

                  <span>
                    Web Development
                  </span>

                </div>

                <CheckCircle
                  size={17}
                />

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* UPCOMING */}

      <section className="instructor-panel instructor-upcoming">

        <div className="instructor-panel-heading">

          <div>

            <h2>
              Upcoming Course Activities
            </h2>

            <p>
              Keep track of important course activities.
            </p>

          </div>

          <CalendarDays size={21} />

        </div>


        <div className="upcoming-activities">

          <div className="upcoming-activity">

            <div className="activity-icon">
              <CalendarDays size={19} />
            </div>

            <div>

              <strong>
                Java Programming
              </strong>

              <span>
                Enrollment deadline — 30 September 2026
              </span>

            </div>

          </div>


          <div className="upcoming-activity">

            <div className="activity-icon">
              <TrendingUp size={19} />
            </div>

            <div>

              <strong>
                Python Programming
              </strong>

              <span>
                Course review scheduled
              </span>

            </div>

          </div>


          <div className="upcoming-activity">

            <div className="activity-icon">
              <GraduationCap size={19} />
            </div>

            <div>

              <strong>
                Advanced Web Development
              </strong>

              <span>
                85 students currently enrolled
              </span>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default InstructorDashboard;