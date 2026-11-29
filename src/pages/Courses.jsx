import {
  BookOpen,
  CalendarDays,
  Search,
  Users,
  Star,
  ArrowRight,
  GraduationCap,
  Sparkles,
  Code2,
  Coffee,
  Cloud,
  Database,
  Layers,
  Globe,
  SlidersHorizontal,
  Award,
  X
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";
import "./Courses.css";

const courses = [
  {
    id: 1,
    name: "Java Programming",
    category: "PROGRAMMING",
    instructor: "John Smith",
    description:
      "Learn Java programming from fundamentals to object-oriented programming.",
    fee: 20000,
    capacity: 50,
    seats: 25,
    deadline: "30 Sep 2026",
    rating: 4.8,
    theme: "java",
    icon: Coffee,
    symbol: "JAVA"
  },
  {
    id: 2,
    name: "Python Programming",
    category: "PROGRAMMING",
    instructor: "David Kumar",
    description:
      "Build a strong foundation in Python and develop practical applications.",
    fee: 18000,
    capacity: 40,
    seats: 15,
    deadline: "25 Sep 2026",
    rating: 4.7,
    theme: "python",
    icon: Code2,
    symbol: "PYTHON"
  },
  {
    id: 3,
    name: "Cloud Computing",
    category: "CLOUD",
    instructor: "Sarah Wilson",
    description:
      "Understand cloud computing, virtualization, storage and cloud services.",
    fee: 25000,
    capacity: 30,
    seats: 10,
    deadline: "28 Sep 2026",
    rating: 4.9,
    theme: "cloud",
    icon: Cloud,
    symbol: "CLOUD"
  },
  {
    id: 4,
    name: "DevOps Engineering",
    category: "DEVOPS",
    instructor: "Michael Brown",
    description:
      "Learn CI/CD, Docker, Kubernetes and modern DevOps practices.",
    fee: 30000,
    capacity: 35,
    seats: 12,
    deadline: "20 Sep 2026",
    rating: 4.8,
    theme: "devops",
    icon: Layers,
    symbol: "DEVOPS"
  },
  {
    id: 5,
    name: "Web Development",
    category: "WEB",
    instructor: "Emily Johnson",
    description:
      "Learn HTML, CSS, JavaScript and modern frontend development.",
    fee: 22000,
    capacity: 45,
    seats: 20,
    deadline: "05 Oct 2026",
    rating: 4.6,
    theme: "web",
    icon: Globe,
    symbol: "WEB"
  },
  {
    id: 6,
    name: "Database Management",
    category: "DATABASE",
    instructor: "Robert Davis",
    description:
      "Learn SQL, database design, normalization and database management.",
    fee: 19000,
    capacity: 40,
    seats: 18,
    deadline: "02 Oct 2026",
    rating: 4.7,
    theme: "database",
    icon: Database,
    symbol: "SQL"
  }
];

const categories = [
  { value: "ALL", label: "All Courses" },
  { value: "PROGRAMMING", label: "Programming" },
  { value: "WEB", label: "Web Development" },
  { value: "CLOUD", label: "Cloud Computing" },
  { value: "DEVOPS", label: "DevOps" },
  { value: "DATABASE", label: "Database" }
];

function Courses() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [sort, setSort] = useState("DEFAULT");

  const filteredCourses = courses
    .filter((course) => {

      const query = search.trim().toLowerCase();

      const matchesSearch =
        course.name.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query);

      const matchesCategory =
        category === "ALL" ||
        course.category === category;

      return matchesSearch && matchesCategory;

    })
    .sort((a, b) => {

      if (sort === "PRICE_LOW") {
        return a.fee - b.fee;
      }

      if (sort === "PRICE_HIGH") {
        return b.fee - a.fee;
      }

      if (sort === "RATING") {
        return b.rating - a.rating;
      }

      if (sort === "NAME") {
        return a.name.localeCompare(b.name);
      }

      return a.id - b.id;

    });

  const resetFilters = () => {
    setSearch("");
    setCategory("ALL");
    setSort("DEFAULT");
  };

  return (

    <main className="premium-courses">

      {/* PREMIUM HERO BANNER */}

      <section className="pc-hero">

        <div className="pc-hero-content">

          <div className="pc-hero-badge">
            <Sparkles size={17} />
            ELEVATE YOUR FUTURE
          </div>

          <h1>
            Discover Your
            <br />
            Next Big <span>Skill.</span>
          </h1>

          <h3>Learn without limits.</h3>

          <p>
            Explore expertly designed courses,
            develop industry-ready skills and
            unlock your full potential with AcademiaX.
          </p>

          <a
            href="#premium-course-list"
            className="pc-gold-button"
          >
            Explore Courses
            <ArrowRight size={20} />
          </a>

          <div className="pc-hero-trust">

            <div>
              <Award size={20} />
              Quality Learning
            </div>

            <div>
              <Users size={20} />
              Expert Instructors
            </div>

          </div>

        </div>

        {/* HERO ILLUSTRATION */}

        <div className="pc-hero-visual">

          <div className="pc-orbit pc-orbit-one" />
          <div className="pc-orbit pc-orbit-two" />

          <div className="pc-floating-icon pc-float-one">
            <Code2 size={32} />
          </div>

          <div className="pc-floating-icon pc-float-two">
            <Award size={32} />
          </div>

          <div className="pc-floating-icon pc-float-three">
            <Sparkles size={28} />
          </div>

          <div className="pc-education-object">

            <div className="pc-cap">
              <GraduationCap
                size={135}
                strokeWidth={1.2}
              />
            </div>

            <div className="pc-book pc-book-gold">
              <span>KNOWLEDGE</span>
            </div>

            <div className="pc-book pc-book-green">
              <span>SUCCESS</span>
            </div>

            <div className="pc-book pc-book-cream">
              <span>ACADEMIAX</span>
            </div>

          </div>

        </div>

      </section>

      {/* COURSE CATALOG */}

      <section
        className="pc-catalog"
        id="premium-course-list"
      >

        {/* SEARCH AND SORT */}

        <div className="pc-toolbar">

          <div className="pc-search">

            <Search size={23} />

            <input
              type="text"
              placeholder="Search courses or instructors..."
              aria-label="Search courses"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="pc-clear-search"
                aria-label="Clear search"
                onClick={() => setSearch("")}
              >
                <X size={19} />
              </button>
            )}

          </div>

          <div className="pc-sort">

            <SlidersHorizontal size={19} />

            <select
              value={sort}
              aria-label="Sort courses"
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="DEFAULT">
                Recommended
              </option>

              <option value="RATING">
                Highest Rated
              </option>

              <option value="PRICE_LOW">
                Price: Low to High
              </option>

              <option value="PRICE_HIGH">
                Price: High to Low
              </option>

              <option value="NAME">
                Name: A to Z
              </option>
            </select>

          </div>

        </div>

        {/* CATEGORY FILTERS */}

        <div className="pc-categories">

          {categories.map((item) => (

            <button
              type="button"
              key={item.value}
              aria-pressed={category === item.value}
              className={
                category === item.value
                  ? "pc-category active"
                  : "pc-category"
              }
              onClick={() => setCategory(item.value)}
            >
              {item.label}
            </button>

          ))}

        </div>

        {/* SECTION HEADING */}

        <div className="pc-section-heading">

          <div>

            <span className="pc-section-label">
              INVEST IN YOURSELF
            </span>

            <h2>Explore Our Courses</h2>

            <p>
              Find the perfect course for your next career move.
            </p>

          </div>

          <div className="pc-course-count">
            <BookOpen size={19} />
            <strong>{filteredCourses.length}</strong>
            Courses
          </div>

        </div>

        {/* COURSE GRID */}

        <div className="pc-grid">

          {filteredCourses.length === 0 ? (

            <div className="pc-empty">

              <BookOpen size={60} />

              <h2>No courses found</h2>

              <p>
                Try a different search or category.
              </p>

              <button
                type="button"
                onClick={resetFilters}
              >
                Reset Filters
              </button>

            </div>

          ) : (

            filteredCourses.map((course) => {

              const CourseIcon = course.icon;

              const deadlinePassed =
                new Date(course.deadline + " 23:59:59") <
                new Date();

              return (

                <article
                  className="pc-card"
                  key={course.id}
                >

                  {/* COLORFUL COURSE THUMBNAIL */}

                  <div
                    className={
                      `pc-thumbnail pc-theme-${course.theme}`
                    }
                  >

                    <span className="pc-thumbnail-label">
                      {course.category}
                    </span>

                    <div className="pc-decoration pc-circle-one" />
                    <div className="pc-decoration pc-circle-two" />

                    <div className="pc-3d-icon">

                      <CourseIcon
                        size={75}
                        strokeWidth={1.6}
                      />

                    </div>

                    <div className="pc-thumbnail-symbol">
                      {course.symbol}
                    </div>

                    <Sparkles
                      className="pc-thumbnail-sparkle"
                      size={26}
                    />

                  </div>

                  {/* COURSE CONTENT */}

                  <div className="pc-card-content">

                    <div className="pc-rating">

                      <Star
                        size={17}
                        fill="currentColor"
                      />

                      <strong>{course.rating}</strong>

                      <span>Course Rating</span>

                    </div>

                    <h2>{course.name}</h2>

                    <div className="pc-instructor">

                      <div className="pc-instructor-avatar">
                        {course.instructor.charAt(0)}
                      </div>

                      <span>
                        By {course.instructor}
                      </span>

                    </div>

                    <p className="pc-description">
                      {course.description}
                    </p>

                    {/* COURSE INFORMATION */}

                    <div className="pc-meta">

                      <div>
                        <Users size={17} />
                        {course.seats} seats left
                      </div>

                      <div>
                        <CalendarDays size={17} />
                        {course.deadline}
                      </div>

                    </div>

                    {/* SEAT AVAILABILITY */}

                    <div className="pc-seat-info">

                      <span>Seat availability</span>

                      <strong>
                        {course.seats}/{course.capacity}
                      </strong>

                    </div>

                    <div className="pc-progress">

                      <div
                        style={{
                          width: `${
                            (course.seats / course.capacity) * 100
                          }%`
                        }}
                      />

                    </div>

                    {deadlinePassed && (
                      <div className="pc-deadline-warning">
                        Enrollment deadline passed
                      </div>
                    )}

                    {/* PRICE AND VIEW BUTTON */}

                    <div className="pc-card-bottom">

                      <div className="pc-fee">

                        <span>Course Fee</span>

                        <strong>
                          ₹{course.fee.toLocaleString("en-IN")}
                        </strong>

                      </div>

                      <Link
                        to={`/courses/${course.id}`}
                        className="pc-view-button"
                      >
                        View Course
                        <ArrowRight size={17} />
                      </Link>

                    </div>

                  </div>

                </article>

              );

            })

          )}

        </div>

      </section>

      {/* BOTTOM PREMIUM BANNER */}

      <section className="pc-bottom-banner">

        <div className="pc-bottom-icon">
          <GraduationCap size={55} />
        </div>

        <div>

          <span>YOUR FUTURE STARTS HERE</span>

          <h2>Learn Today. Lead Tomorrow.</h2>

          <p>
            Every new skill brings you one step
            closer to your dreams.
          </p>

        </div>

        <Link
          to="/register"
          className="pc-gold-button"
        >
          Get Started
          <ArrowRight size={19} />
        </Link>

      </section>

    </main>

  );

}

export default Courses;