import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle,
  GraduationCap,
  ShieldCheck,
  Users
} from "lucide-react";

import {
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

import { useState } from "react";

function Enrollment() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [accepted, setAccepted] = useState(false);

  const course = {
    id: Number(id),
    name: "Java Programming",
    category: "PROGRAMMING",
    instructor: "John Smith",
    fee: 20000,
    capacity: 50,
    seats: 25,
    deadline: "30 September 2026",
    duration: "8 Weeks"
  };

  const handleEnrollment = (event) => {

    event.preventDefault();

    if (!accepted) {
      alert(
        "Please accept the terms and conditions."
      );
      return;
    }

    navigate(`/payment/${course.id}`);
  };

  return (
    <main className="enrollment-page">

      {/* PAGE HEADER */}

      <div className="enrollment-header">

        <Link
          to={`/courses/${course.id}`}
          className="back-courses"
        >
          <ArrowLeft size={17} />
          Back to Course
        </Link>

        <span className="page-label">
          COURSE ENROLLMENT
        </span>

        <h1>
          Enroll in Your Course
        </h1>

        <p>
          Review the course details and confirm
          your enrollment.
        </p>

      </div>


      {/* CONTENT */}

      <section className="enrollment-layout">

        {/* LEFT */}

        <div className="enrollment-form-card">

          <div className="enrollment-step">

            <div className="step-number">
              1
            </div>

            <div>
              <h2>
                Confirm Enrollment
              </h2>

              <p>
                Please review your course information
                before continuing.
              </p>
            </div>

          </div>


          <div className="student-notice">

            <GraduationCap size={21} />

            <div>
              <strong>
                Student Enrollment
              </strong>

              <p>
                Your account details will be used
                to create this enrollment.
              </p>
            </div>

          </div>


          <div className="enrollment-checks">

            <div>
              <CheckCircle size={19} />

              <span>
                I confirm that I want to enroll
                in this course.
              </span>
            </div>

            <div>
              <CheckCircle size={19} />

              <span>
                I understand that seats are limited
                and enrollment is subject to availability.
              </span>
            </div>

            <div>
              <CheckCircle size={19} />

              <span>
                I agree to the course enrollment
                terms and conditions.
              </span>
            </div>

          </div>


          <label className="enrollment-terms">

            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) =>
                setAccepted(event.target.checked)
              }
            />

            <span>
              I accept the Terms & Conditions
              and confirm that the information
              provided is correct.
            </span>

          </label>


          <button
            className="continue-payment-button"
            onClick={handleEnrollment}
          >
            Continue to Payment
            <ArrowRight size={18} />
          </button>

        </div>


        {/* RIGHT */}

        <aside className="enrollment-summary">

          <div className="summary-top">

            <div className="summary-icon">
              <GraduationCap size={25} />
            </div>

            <span>
              COURSE
            </span>

          </div>

          <h2>
            {course.name}
          </h2>

          <p className="summary-instructor">
            By {course.instructor}
          </p>


          <div className="summary-details">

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

            <div>
              <GraduationCap size={17} />

              <span>
                Duration: {course.duration}
              </span>
            </div>

          </div>


          <div className="summary-price">

            <span>
              Total Course Fee
            </span>

            <strong>
              ₹{course.fee.toLocaleString("en-IN")}
            </strong>

          </div>


          <div className="secure-enrollment">

            <ShieldCheck size={18} />

            <span>
              Secure enrollment and payment
            </span>

          </div>

        </aside>

      </section>

    </main>
  );
}

export default Enrollment;