import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
  GraduationCap,
  Image,
  Plus,
  Save,
  Users
} from "lucide-react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  useState
} from "react";

function CreateCourse() {

  const navigate = useNavigate();

  const [courseData, setCourseData] = useState({
    title: "",
    category: "PROGRAMMING",
    description: "",
    instructor: "Instructor",
    fee: "",
    capacity: "",
    duration: "",
    deadline: "",
    level: "BEGINNER"
  });

  const [topics, setTopics] = useState([
    ""
  ]);

  const [created, setCreated] = useState(false);


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;

    setCourseData({
      ...courseData,
      [name]: value
    });

  };


  const handleTopicChange = (
    index,
    value
  ) => {

    const updatedTopics = [
      ...topics
    ];

    updatedTopics[index] = value;

    setTopics(updatedTopics);

  };


  const addTopic = () => {

    setTopics([
      ...topics,
      ""
    ]);

  };


  const removeTopic = (index) => {

    if (topics.length === 1) {
      return;
    }

    setTopics(
      topics.filter(
        (_, topicIndex) =>
          topicIndex !== index
      )
    );

  };


  const handleSubmit = (event) => {

    event.preventDefault();

    setCreated(true);

  };


  if (created) {

    return (
      <main className="create-course-page">

        <div className="course-created-success">

          <div className="course-created-icon">
            <CheckCircle size={55} />
          </div>

          <span>
            COURSE CREATED
          </span>

          <h1>
            Course Created Successfully!
          </h1>

          <p>
            Your course has been created successfully
            and is ready to be managed.
          </p>

          <div className="created-course-name">

            <BookOpen size={21} />

            <strong>
              {courseData.title}
            </strong>

          </div>

          <div className="created-course-actions">

            <Link
              to="/instructor/courses"
              className="created-primary-button"
            >
              Manage Courses
            </Link>

            <button
              onClick={() => {
                setCreated(false);

                setCourseData({
                  title: "",
                  category: "PROGRAMMING",
                  description: "",
                  instructor: "Instructor",
                  fee: "",
                  capacity: "",
                  duration: "",
                  deadline: "",
                  level: "BEGINNER"
                });

                setTopics([""]);
              }}
              className="created-secondary-button"
            >
              Create Another
            </button>

          </div>

        </div>

      </main>
    );
  }


  return (
    <main className="create-course-page">

      {/* HEADER */}

      <section className="create-course-header">

        <Link
          to="/instructor"
          className="back-courses"
        >
          <ArrowLeft size={17} />
          Back to Instructor Dashboard
        </Link>

        <span className="page-label">
          COURSE MANAGEMENT
        </span>

        <h1>
          Create New Course
        </h1>

        <p>
          Create a professional course for students
          to enroll in and learn.
        </p>

      </section>


      {/* FORM */}

      <form
        className="create-course-layout"
        onSubmit={handleSubmit}
      >

        {/* MAIN FORM */}

        <div className="create-course-form">

          {/* BASIC INFORMATION */}

          <section className="create-form-section">

            <div className="create-section-heading">

              <div className="create-heading-icon">
                <BookOpen size={20} />
              </div>

              <div>

                <h2>
                  Basic Information
                </h2>

                <p>
                  Provide the basic details about your course.
                </p>

              </div>

            </div>


            <div className="create-form-grid">

              <div className="create-field full">

                <label>
                  Course Title *
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Full Stack Web Development"
                  value={courseData.title}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="create-field">

                <label>
                  Category *
                </label>

                <select
                  name="category"
                  value={courseData.category}
                  onChange={handleChange}
                >

                  <option value="PROGRAMMING">
                    Programming
                  </option>

                  <option value="WEB">
                    Web Development
                  </option>

                  <option value="CLOUD">
                    Cloud Computing
                  </option>

                  <option value="DEVOPS">
                    DevOps
                  </option>

                  <option value="DATABASE">
                    Database
                  </option>

                  <option value="DATA SCIENCE">
                    Data Science
                  </option>

                </select>

              </div>


              <div className="create-field">

                <label>
                  Course Level *
                </label>

                <select
                  name="level"
                  value={courseData.level}
                  onChange={handleChange}
                >

                  <option value="BEGINNER">
                    Beginner
                  </option>

                  <option value="INTERMEDIATE">
                    Intermediate
                  </option>

                  <option value="ADVANCED">
                    Advanced
                  </option>

                </select>

              </div>


              <div className="create-field full">

                <label>
                  Course Description *
                </label>

                <textarea
                  name="description"
                  rows="6"
                  placeholder="Describe what students will learn..."
                  value={courseData.description}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

          </section>


          {/* COURSE DETAILS */}

          <section className="create-form-section">

            <div className="create-section-heading">

              <div className="create-heading-icon">
                <GraduationCap size={20} />
              </div>

              <div>

                <h2>
                  Course Details
                </h2>

                <p>
                  Configure pricing, capacity and duration.
                </p>

              </div>

            </div>


            <div className="create-form-grid">

              <div className="create-field">

                <label>
                  Course Fee *
                </label>

                <div className="create-input-with-icon">

                  <DollarSign size={17} />

                  <input
                    type="number"
                    name="fee"
                    placeholder="20000"
                    min="0"
                    value={courseData.fee}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              <div className="create-field">

                <label>
                  Student Capacity *
                </label>

                <div className="create-input-with-icon">

                  <Users size={17} />

                  <input
                    type="number"
                    name="capacity"
                    placeholder="50"
                    min="1"
                    value={courseData.capacity}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              <div className="create-field">

                <label>
                  Course Duration *
                </label>

                <div className="create-input-with-icon">

                  <Clock size={17} />

                  <input
                    type="text"
                    name="duration"
                    placeholder="8 Weeks"
                    value={courseData.duration}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              <div className="create-field">

                <label>
                  Enrollment Deadline *
                </label>

                <div className="create-input-with-icon">

                  <CalendarDays size={17} />

                  <input
                    type="date"
                    name="deadline"
                    value={courseData.deadline}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

            </div>

          </section>


          {/* LEARNING TOPICS */}

          <section className="create-form-section">

            <div className="create-section-heading">

              <div className="create-heading-icon">
                <FileText size={20} />
              </div>

              <div>

                <h2>
                  What Students Will Learn
                </h2>

                <p>
                  Add the topics covered in your course.
                </p>

              </div>

            </div>


            <div className="topics-editor">

              {topics.map(
                (topic, index) => (

                  <div
                    className="topic-editor-row"
                    key={index}
                  >

                    <div className="topic-number">
                      {index + 1}
                    </div>

                    <input
                      type="text"
                      placeholder={`Learning topic ${index + 1}`}
                      value={topic}
                      onChange={(event) =>
                        handleTopicChange(
                          index,
                          event.target.value
                        )
                      }
                      required
                    />

                    {topics.length > 1 && (

                      <button
                        type="button"
                        className="remove-topic"
                        onClick={() =>
                          removeTopic(index)
                        }
                      >
                        ×
                      </button>

                    )}

                  </div>

                )
              )}

              <button
                type="button"
                className="add-topic-button"
                onClick={addTopic}
              >
                <Plus size={16} />
                Add Learning Topic
              </button>

            </div>

          </section>


          {/* COURSE IMAGE */}

          <section className="create-form-section">

            <div className="create-section-heading">

              <div className="create-heading-icon">
                <Image size={20} />
              </div>

              <div>

                <h2>
                  Course Thumbnail
                </h2>

                <p>
                  Add an image that represents your course.
                </p>

              </div>

            </div>


            <div className="course-image-upload">

              <Image size={32} />

              <h3>
                Upload Course Image
              </h3>

              <p>
                Recommended size: 1200 × 700 pixels
              </p>

              <button
                type="button"
                onClick={() =>
                  alert("Image upload will be connected to the backend later.")
                }
              >
                Choose Image
              </button>

            </div>

          </section>


          {/* SUBMIT */}

          <div className="create-course-submit">

            <Link
              to="/instructor"
              className="cancel-course-button"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="save-course-button"
            >
              <Save size={17} />
              Create Course
            </button>

          </div>

        </div>


        {/* PREVIEW */}

        <aside className="course-preview">

          <div className="preview-heading">

            <h2>
              Course Preview
            </h2>

            <span>
              LIVE PREVIEW
            </span>

          </div>


          <div className="preview-card">

            <div className="preview-image">
              <GraduationCap size={35} />

              <span>
                {courseData.category}
              </span>
            </div>


            <div className="preview-content">

              <span className="preview-level">
                {courseData.level}
              </span>

              <h3>
                {courseData.title ||
                  "Your Course Title"}
              </h3>

              <p>
                {courseData.description ||
                  "Your course description will appear here."}
              </p>


              <div className="preview-info">

                <div>
                  <Users size={15} />

                  <span>
                    {courseData.capacity ||
                      "0"} seats
                  </span>
                </div>

                <div>
                  <Clock size={15} />

                  <span>
                    {courseData.duration ||
                      "Duration"}
                  </span>
                </div>

              </div>


              <div className="preview-bottom">

                <strong>
                  ₹
                  {courseData.fee
                    ? Number(
                        courseData.fee
                      ).toLocaleString("en-IN")
                    : "0"}
                </strong>

                <span>
                  Course Fee
                </span>

              </div>

            </div>

          </div>


          <div className="preview-checklist">

            <h3>
              Course Checklist
            </h3>

            <div>
              <CheckCircle size={16} />
              Course title added
            </div>

            <div>
              <CheckCircle size={16} />
              Course description added
            </div>

            <div>
              <CheckCircle size={16} />
              Pricing configured
            </div>

            <div>
              <CheckCircle size={16} />
              Learning topics added
            </div>

          </div>

        </aside>

      </form>

    </main>
  );
}

export default CreateCourse;