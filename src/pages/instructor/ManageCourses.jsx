import {
  Search,
  BookOpen,
  Users,
  CheckCircle,
  XCircle,
  Edit3,
  Trash2,
  Eye,
  Clock,
  Star,
  MoreVertical
} from "lucide-react";

import { useState } from "react";

function ManageCourses() {

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Java Programming",
      instructor: "Dr. Sarah Wilson",
      category: "Programming",
      students: 125,
      rating: 4.8,
      price: 20000,
      status: "ACTIVE",
      duration: "8 Weeks"
    },
    {
      id: 2,
      title: "Python Programming",
      instructor: "John Smith",
      category: "Programming",
      students: 110,
      rating: 4.7,
      price: 18000,
      status: "ACTIVE",
      duration: "7 Weeks"
    },
    {
      id: 3,
      title: "Advanced Web Development",
      instructor: "Priya Sharma",
      category: "Web Development",
      students: 85,
      rating: 4.9,
      price: 22000,
      status: "ACTIVE",
      duration: "10 Weeks"
    },
    {
      id: 4,
      title: "Cloud Computing",
      instructor: "Michael Brown",
      category: "Cloud",
      students: 75,
      rating: 4.6,
      price: 24000,
      status: "PENDING",
      duration: "8 Weeks"
    },
    {
      id: 5,
      title: "Docker & Kubernetes",
      instructor: "David Miller",
      category: "DevOps",
      students: 0,
      rating: 0,
      price: 25000,
      status: "DRAFT",
      duration: "6 Weeks"
    },
    {
      id: 6,
      title: "React Development",
      instructor: "Ananya Rao",
      category: "Web Development",
      students: 92,
      rating: 4.8,
      price: 21000,
      status: "SUSPENDED",
      duration: "8 Weeks"
    }
  ]);


  const filteredCourses = courses.filter((course) => {

    const searchText = search.toLowerCase();

    const matchesSearch =
      course.title.toLowerCase().includes(searchText) ||
      course.instructor.toLowerCase().includes(searchText) ||
      course.category.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "ALL" ||
      course.status === statusFilter;

    const matchesCategory =
      categoryFilter === "ALL" ||
      course.category === categoryFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesCategory
    );
  });


  const updateCourseStatus = (id, newStatus) => {

    setCourses(
      courses.map((course) => {

        if (course.id !== id) {
          return course;
        }

        return {
          ...course,
          status: newStatus
        };
      })
    );
  };


  const deleteCourse = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) {
      return;
    }

    setCourses(
      courses.filter(
        (course) => course.id !== id
      )
    );
  };


  const activeCourses = courses.filter(
    (course) => course.status === "ACTIVE"
  ).length;

  const pendingCourses = courses.filter(
    (course) => course.status === "PENDING"
  ).length;

  const draftCourses = courses.filter(
    (course) => course.status === "DRAFT"
  ).length;

  const suspendedCourses = courses.filter(
    (course) => course.status === "SUSPENDED"
  ).length;

  const totalStudents = courses.reduce(
    (total, course) =>
      total + course.students,
    0
  );


  return (
    <main className="admin-manage-courses-page">

      {/* HEADER */}

      <section className="admin-courses-header">

        <div>

          <span className="page-label">
            COURSE ADMINISTRATION
          </span>

          <h1>
            Manage Courses
          </h1>

          <p>
            Review, approve and manage all platform courses.
          </p>

        </div>


        <div className="admin-course-header-icon">
          <BookOpen size={24} />
        </div>

      </section>


      {/* STATISTICS */}

      <section className="admin-course-stats">

        <div className="admin-course-stat-card">

          <div className="admin-course-stat-icon blue">
            <BookOpen size={21} />
          </div>

          <div>

            <span>
              Total Courses
            </span>

            <strong>
              {courses.length}
            </strong>

          </div>

        </div>


        <div className="admin-course-stat-card">

          <div className="admin-course-stat-icon green">
            <CheckCircle size={21} />
          </div>

          <div>

            <span>
              Active
            </span>

            <strong>
              {activeCourses}
            </strong>

          </div>

        </div>


        <div className="admin-course-stat-card">

          <div className="admin-course-stat-icon orange">
            <Clock size={21} />
          </div>

          <div>

            <span>
              Pending
            </span>

            <strong>
              {pendingCourses}
            </strong>

          </div>

        </div>


        <div className="admin-course-stat-card">

          <div className="admin-course-stat-icon purple">
            <BookOpen size={21} />
          </div>

          <div>

            <span>
              Drafts
            </span>

            <strong>
              {draftCourses}
            </strong>

          </div>

        </div>


        <div className="admin-course-stat-card">

          <div className="admin-course-stat-icon red">
            <XCircle size={21} />
          </div>

          <div>

            <span>
              Suspended
            </span>

            <strong>
              {suspendedCourses}
            </strong>

          </div>

        </div>


        <div className="admin-course-stat-card">

          <div className="admin-course-stat-icon teal">
            <Users size={21} />
          </div>

          <div>

            <span>
              Enrollments
            </span>

            <strong>
              {totalStudents}
            </strong>

          </div>

        </div>

      </section>


      {/* SEARCH & FILTERS */}

      <section className="admin-course-tools">

        <div className="admin-course-search">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search course, instructor or category..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>


        <div className="admin-course-filters">

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >

            <option value="ALL">
              All Status
            </option>

            <option value="ACTIVE">
              Active
            </option>

            <option value="PENDING">
              Pending
            </option>

            <option value="DRAFT">
              Draft
            </option>

            <option value="SUSPENDED">
              Suspended
            </option>

          </select>


          <select
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(event.target.value)
            }
          >

            <option value="ALL">
              All Categories
            </option>

            <option value="Programming">
              Programming
            </option>

            <option value="Web Development">
              Web Development
            </option>

            <option value="Cloud">
              Cloud
            </option>

            <option value="DevOps">
              DevOps
            </option>

          </select>

        </div>

      </section>


      {/* COURSE TABLE */}

      <section className="admin-courses-panel">

        <div className="admin-courses-panel-header">

          <div>

            <h2>
              Platform Courses
            </h2>

            <p>
              {filteredCourses.length} courses found
            </p>

          </div>

        </div>


        <div className="admin-courses-table-wrapper">

          <table className="admin-courses-table">

            <thead>

              <tr>

                <th>
                  COURSE
                </th>

                <th>
                  INSTRUCTOR
                </th>

                <th>
                  STUDENTS
                </th>

                <th>
                  RATING
                </th>

                <th>
                  PRICE
                </th>

                <th>
                  STATUS
                </th>

                <th>
                  ACTIONS
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredCourses.map(
                (course) => (

                  <tr key={course.id}>

                    {/* COURSE */}

                    <td>

                      <div className="admin-managed-course">

                        <div className="admin-course-avatar">
                          <BookOpen size={18} />
                        </div>

                        <div>

                          <strong>
                            {course.title}
                          </strong>

                          <span>
                            {course.category}
                            {" • "}
                            {course.duration}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* INSTRUCTOR */}

                    <td>

                      <span className="admin-course-instructor">
                        {course.instructor}
                      </span>

                    </td>


                    {/* STUDENTS */}

                    <td>

                      <div className="admin-course-students">

                        <Users size={14} />

                        <span>
                          {course.students}
                        </span>

                      </div>

                    </td>


                    {/* RATING */}

                    <td>

                      <div className="admin-course-rating">

                        <Star
                          size={14}
                          fill="currentColor"
                        />

                        <span>
                          {course.rating || "—"}
                        </span>

                      </div>

                    </td>


                    {/* PRICE */}

                    <td>

                      <strong className="admin-course-price">
                        ₹
                        {course.price.toLocaleString(
                          "en-IN"
                        )}
                      </strong>

                    </td>


                    {/* STATUS */}

                    <td>

                      <span
                        className={
                          course.status === "ACTIVE"
                            ? "admin-course-status active"
                            : course.status === "PENDING"
                            ? "admin-course-status pending"
                            : course.status === "DRAFT"
                            ? "admin-course-status draft"
                            : "admin-course-status suspended"
                        }
                      >
                        {course.status}
                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td>

                      <div className="admin-course-actions">

                        <button
                          className="admin-course-action view"
                          title="View Course"
                          onClick={() =>
                            alert(
                              `${course.title} details will be connected later.`
                            )
                          }
                        >
                          <Eye size={15} />
                        </button>


                        <button
                          className="admin-course-action edit"
                          title="Edit Course"
                          onClick={() =>
                            alert(
                              "Course editing will be connected to the backend later."
                            )
                          }
                        >
                          <Edit3 size={15} />
                        </button>


                        {course.status === "PENDING" && (

                          <button
                            className="admin-course-action approve"
                            title="Approve Course"
                            onClick={() =>
                              updateCourseStatus(
                                course.id,
                                "ACTIVE"
                              )
                            }
                          >
                            <CheckCircle size={15} />
                          </button>

                        )}


                        {course.status === "ACTIVE" && (

                          <button
                            className="admin-course-action suspend"
                            title="Suspend Course"
                            onClick={() =>
                              updateCourseStatus(
                                course.id,
                                "SUSPENDED"
                              )
                            }
                          >
                            <XCircle size={15} />
                          </button>

                        )}


                        {course.status === "SUSPENDED" && (

                          <button
                            className="admin-course-action approve"
                            title="Activate Course"
                            onClick={() =>
                              updateCourseStatus(
                                course.id,
                                "ACTIVE"
                              )
                            }
                          >
                            <CheckCircle size={15} />
                          </button>

                        )}


                        <button
                          className="admin-course-action delete"
                          title="Delete Course"
                          onClick={() =>
                            deleteCourse(course.id)
                          }
                        >
                          <Trash2 size={15} />
                        </button>


                        <button
                          className="admin-course-action more"
                          title="More Options"
                          onClick={() =>
                            alert(
                              "More course options will be connected later."
                            )
                          }
                        >
                          <MoreVertical size={15} />
                        </button>

                      </div>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>


          {filteredCourses.length === 0 && (

            <div className="admin-courses-empty">

              <BookOpen size={42} />

              <h3>
                No courses found
              </h3>

              <p>
                Try changing your search or filters.
              </p>

            </div>

          )}

        </div>

      </section>


      {/* ADMIN NOTICE */}

      <section className="admin-course-notice">

        <ShieldCheck size={21} />

        <div>

          <strong>
            Course Administration
          </strong>

          <p>
            Course approval, suspension and deletion are
            currently handled locally for frontend testing.
            These actions will be connected to the backend
            and database later.
          </p>

        </div>

      </section>

    </main>
  );
}

export default ManageCourses;