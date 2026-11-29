


import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle,
  Clock,
  CreditCard,
  GraduationCap,
  PlayCircle,
  TrendingUp,
  Users,
  LayoutDashboard,
  Library,
  Award,
  Sparkles,
  Trophy,
  Cloud,
  Code2,
  Container,
  Target,
  LogOut,
  ChevronRight
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const studentName =
    localStorage.getItem("name") || "Student";

  const enrolledCourses = [
    {
      id: 1,
      name: "Java Programming",
      instructor: "John Smith",
      progress: 75,
      completedLessons: 18,
      totalLessons: 24,
      nextLesson: "Collections Framework",
      deadline: "30 Sep 2026",
      theme: "java",
      icon: Code2
    },
    {
      id: 3,
      name: "Cloud Computing",
      instructor: "Sarah Wilson",
      progress: 45,
      completedLessons: 12,
      totalLessons: 27,
      nextLesson: "Cloud Storage",
      deadline: "28 Sep 2026",
      theme: "cloud",
      icon: Cloud
    },
    {
      id: 4,
      name: "DevOps Engineering",
      instructor: "Michael Brown",
      progress: 25,
      completedLessons: 6,
      totalLessons: 24,
      nextLesson: "Docker Fundamentals",
      deadline: "20 Sep 2026",
      theme: "devops",
      icon: Container
    }
  ];

  const completedCourses = enrolledCourses.filter(
    course => course.progress === 100
  ).length;

  const activeCourses = enrolledCourses.filter(
    course => course.progress < 100
  ).length;

  const completedLessons = enrolledCourses.reduce(
    (total, course) => total + course.completedLessons, 0
  );

  const totalLessons = enrolledCourses.reduce(
    (total, course) => total + course.totalLessons, 0
  );

  const overallProgress = Math.round(
    completedLessons / totalLessons * 100
  );

  const stats = [
    {
      label: "Enrolled Courses",
      value: enrolledCourses.length,
      icon: BookOpen,
      theme: "emerald"
    },
    {
      label: "Active Courses",
      value: activeCourses,
      icon: PlayCircle,
      theme: "purple"
    },
    {
      label: "Completed Courses",
      value: completedCourses,
      icon: CheckCircle,
      theme: "blue"
    },
    {
      label: "Overall Progress",
      value: `${overallProgress}%`,
      icon: TrendingUp,
      theme: "gold"
    }
  ];

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("name");
    localStorage.removeItem("role");

    window.dispatchEvent(new Event("authChange"));

    navigate("/login", { replace: true });

  };

  return (

    <main className="ultra-dashboard">

      {/* SIDEBAR */}

      <aside className="ud-sidebar">

        <Link to="/" className="ud-brand">

          <div className="ud-brand-icon">
            <GraduationCap size={28} />
          </div>

          <div>
            <h2>AcademiaX</h2>
            <span>LEARNING PORTAL</span>
          </div>

        </Link>

        <div className="ud-sidebar-label">
          WORKSPACE
        </div>

        <nav className="ud-navigation">

          <Link to="/dashboard" className="ud-nav-active">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link to="/my-courses">
            <BookOpen size={20} />
            My Courses
          </Link>

          <Link to="/courses">
            <Library size={20} />
            Explore Courses
          </Link>

          <Link to="/profile">
            <Users size={20} />
            My Profile
          </Link>

        </nav>

        <div className="ud-sidebar-label">
          LEARNING
        </div>

        <nav className="ud-navigation">

          <a href="#ud-deadlines">
            <CalendarDays size={20} />
            Deadlines
          </a>

          <a href="#ud-achievements">
            <Award size={20} />
            Achievements
          </a>

          <a href="#ud-payment">
            <CreditCard size={20} />
            Recent Payment
          </a>

        </nav>

        <div className="ud-sidebar-promo">

          <Trophy size={36} />

          <h3>Unlock Your Potential</h3>

          <p>
            Every lesson brings you closer to success.
          </p>

          <Link to="/courses">
            Explore Now
            <ArrowRight size={16} />
          </Link>

        </div>

        <button
          className="ud-logout"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          Sign Out
        </button>

      </aside>


      {/* MAIN DASHBOARD */}

      <div className="ud-main">

        {/* TOP HEADER */}

        <header className="ud-header">

          <div>

            <span className="ud-eyebrow">
              YOUR PERSONAL WORKSPACE
            </span>

            <h1>Student Dashboard</h1>

            <p>
              Your future begins with what you learn today.
            </p>

          </div>

          <Link to="/profile" className="ud-profile">

            <div className="ud-avatar">
              {studentName.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{studentName}</strong>
              <span>Student</span>
            </div>

            <ChevronRight size={17} />

          </Link>

        </header>


        {/* PREMIUM WELCOME BANNER */}

        <section className="ud-hero">

          <div className="ud-hero-circle ud-circle-one" />
          <div className="ud-hero-circle ud-circle-two" />

          <div className="ud-hero-content">

            <div className="ud-hero-badge">
              <Sparkles size={16} />
              ELEVATE YOUR FUTURE
            </div>

            <h2>
              Welcome back,
              <span> {studentName}!</span>
            </h2>

            <p>
              Keep exploring, keep learning and turn
              your ambitions into achievements.
            </p>

            <Link
              to="/my-courses"
              className="ud-gold-button"
            >
              Continue Learning
              <ArrowRight size={19} />
            </Link>

          </div>

          {/* 3D EDUCATION ILLUSTRATION */}

          <div className="ud-hero-art" aria-hidden="true">

            <div className="ud-orbit ud-orbit-one" />
            <div className="ud-orbit ud-orbit-two" />

            <div className="ud-floating ud-float-one">
              <Award size={30} />
            </div>

            <div className="ud-floating ud-float-two">
              <Sparkles size={28} />
            </div>

            <div className="ud-floating ud-float-three">
              <BookOpen size={26} />
            </div>

            <div className="ud-book-stack">

              <div className="ud-cap">
                <GraduationCap
                  size={120}
                  strokeWidth={1.4}
                />
              </div>

              <div className="ud-book ud-book-gold">
                KNOWLEDGE
              </div>

              <div className="ud-book ud-book-green">
                SUCCESS
              </div>

              <div className="ud-book ud-book-white">
                ACADEMIAX
              </div>

            </div>

          </div>

        </section>


        {/* STATISTICS */}

        <section className="ud-stats">

          {stats.map((stat) => {

            const Icon = stat.icon;

            return (

              <article
                key={stat.label}
                className={`ud-stat ud-stat-${stat.theme}`}
              >

                <div className="ud-stat-icon">
                  <Icon size={24} />
                </div>

                <span>{stat.label}</span>

                <strong>{stat.value}</strong>

                <div className="ud-stat-decoration" />

              </article>

            );

          })}

        </section>


        {/* BENTO GRID */}

        <section className="ud-bento">

          {/* MY COURSES */}

          <article className="ud-panel ud-courses-panel">

            <div className="ud-panel-heading">

              <div>

                <span className="ud-eyebrow">
                  YOUR LEARNING JOURNEY
                </span>

                <h2>Continue Learning</h2>

                <p>Pick up where you left off.</p>

              </div>

              <Link to="/my-courses">
                View All
                <ArrowRight size={16} />
              </Link>

            </div>

            <div className="ud-course-list">

              {enrolledCourses.map((course) => {

                const Icon = course.icon;

                return (

                  <div
                    key={course.id}
                    className="ud-course"
                  >

                    <div
                      className={`ud-course-art ud-${course.theme}`}
                    >
                      <Icon size={37} strokeWidth={1.7} />
                    </div>

                    <div className="ud-course-content">

                      <div className="ud-course-title">

                        <div>
                          <h3>{course.name}</h3>
                          <p>By {course.instructor}</p>
                        </div>

                        <strong>{course.progress}%</strong>

                      </div>

                      <div
                        className="ud-progress"
                        role="progressbar"
                        aria-label={`${course.name} progress`}
                        aria-valuenow={course.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >

                        <div
                          className={`ud-progress-${course.theme}`}
                          style={{
                            width: `${course.progress}%`
                          }}
                        />

                      </div>

                      <div className="ud-course-meta">

                        <span>
                          {course.completedLessons}/
                          {course.totalLessons} lessons
                        </span>

                        <span>
                          Next: {course.nextLesson}
                        </span>

                      </div>

                      <Link
                        to={`/courses/${course.id}`}
                        className="ud-continue"
                      >
                        Continue Course
                        <ArrowRight size={15} />
                      </Link>

                    </div>

                  </div>

                );

              })}

            </div>

          </article>


          {/* LEARNING ANALYTICS */}

          <article className="ud-panel ud-analytics">

            <div className="ud-panel-heading">

              <div>
                <span className="ud-eyebrow">
                  PERFORMANCE
                </span>

                <h2>Learning Progress</h2>
              </div>

              <Target size={23} />

            </div>

            <div
              className="ud-progress-ring"
              style={{
                background: `conic-gradient(
                  #047857 ${overallProgress}%,
                  #e7c66c ${overallProgress}% 100%
                )`
              }}
            >

              <div className="ud-ring-center">

                <TrendingUp size={25} />

                <strong>{overallProgress}%</strong>

                <span>Lessons completed</span>

              </div>

            </div>

            <div className="ud-chart-legend">

              <div>
                <i className="ud-dot-green" />
                Completed
                <strong>{completedLessons}</strong>
              </div>

              <div>
                <i className="ud-dot-gold" />
                Remaining
                <strong>
                  {totalLessons - completedLessons}
                </strong>
              </div>

            </div>

            <div className="ud-motivation">
              <Sparkles size={19} />
              Every small step counts!
            </div>

          </article>


          {/* COURSE DEADLINES */}

          <article
            className="ud-panel"
            id="ud-deadlines"
          >

            <div className="ud-panel-heading">

              <div>
                <span className="ud-eyebrow">
                  STAY ORGANIZED
                </span>

                <h2>Course Deadlines</h2>

                <p>Manage your learning schedule.</p>
              </div>

              <CalendarDays size={23} />

            </div>

            <div className="ud-deadline-list">

              {[...enrolledCourses]
                .sort(
                  (a, b) =>
                    new Date(a.deadline) -
                    new Date(b.deadline)
                )
                .map((course) => {

                  const deadline = new Date(course.deadline);
                  deadline.setHours(23, 59, 59, 999);

                  const expired = deadline < new Date();

                  return (

                    <div
                      className="ud-deadline"
                      key={course.id}
                    >

                      <div className="ud-deadline-icon">
                        <Clock size={21} />
                      </div>

                      <div className="ud-deadline-content">
                        <strong>{course.name}</strong>
                        <span>{course.deadline}</span>
                      </div>

                      <span
                        className={
                          expired
                            ? "ud-expired"
                            : "ud-upcoming"
                        }
                      >
                        {expired ? "Passed" : "Upcoming"}
                      </span>

                    </div>

                  );

                })}

            </div>

          </article>


          {/* ACHIEVEMENTS */}

          <article
            className="ud-panel ud-achievements"
            id="ud-achievements"
          >

            <div className="ud-panel-heading">

              <div>

                <span className="ud-eyebrow">
                  YOUR MILESTONES
                </span>

                <h2>Achievements</h2>

              </div>

              <Award size={23} />

            </div>

            <div className="ud-trophy">
              <Trophy size={65} strokeWidth={1.5} />
            </div>

            <h3>Knowledge Explorer</h3>

            <p>
              You have completed {completedLessons} lessons.
              Keep up the great work!
            </p>

            <div className="ud-achievement-badges">

              <div>
                <BookOpen size={25} />
                <span>Explorer</span>
              </div>

              <div>
                <Target size={25} />
                <span>Focused</span>
              </div>

              <div>
                <GraduationCap size={25} />
                <span>Learner</span>
              </div>

            </div>

          </article>


          {/* RECENT PAYMENT */}

          <article
            className="ud-panel ud-payment-panel"
            id="ud-payment"
          >

            <div className="ud-panel-heading">

              <div>

                <span className="ud-eyebrow">
                  TRANSACTIONS
                </span>

                <h2>Recent Payment</h2>

              </div>

              <CreditCard size={23} />

            </div>

            <div className="ud-payment">

              <div className="ud-payment-icon">
                <GraduationCap size={30} />
              </div>

              <div>
                <h3>Java Programming</h3>

                <span className="ud-payment-success">
                  <CheckCircle size={15} />
                  Payment successful
                </span>
              </div>

              <strong>₹20,000</strong>

            </div>

          </article>

        </section>


        {/* QUICK ACTIONS */}

        <section className="ud-quick-section">

          <div className="ud-panel-heading">

            <div>
              <span className="ud-eyebrow">
                EVERYTHING IN ONE PLACE
              </span>

              <h2>Quick Actions</h2>
            </div>

          </div>

          <div className="ud-quick-grid">

            {[
              {
                name: "Explore Courses",
                icon: Library,
                path: "/courses"
              },
              {
                name: "My Courses",
                icon: GraduationCap,
                path: "/my-courses"
              },
              {
                name: "Course Payment",
                icon: CreditCard,
                path: "/payment/1"
              },
              {
                name: "My Profile",
                icon: Users,
                path: "/profile"
              }
            ].map((action) => {

              const Icon = action.icon;

              return (

                <Link
                  key={action.name}
                  to={action.path}
                  className="ud-quick-action"
                >

                  <div>
                    <Icon size={24} />
                  </div>

                  <span>{action.name}</span>

                  <ArrowRight size={17} />

                </Link>

              );

            })}

          </div>

        </section>

        <footer className="ud-footer">

          <GraduationCap size={20} />

          AcademiaX — Learn Today. Lead Tomorrow.

        </footer>

      </div>

    </main>

  );

}

export default Dashboard;
