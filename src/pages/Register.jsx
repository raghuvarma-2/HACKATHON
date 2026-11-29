import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Lock,
  Mail,
  User,
  UserPlus,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  Award,
  CheckCircle,
  Presentation,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import api from "../api/axios";
import "./Register.css";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [role, setRole] = useState("STUDENT");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // PASSWORD STRENGTH

  const passwordStrength =
    Number(password.length >= 8) +
    Number(/[A-Z]/.test(password)) +
    Number(/[0-9]/.test(password)) +
    Number(/[^A-Za-z0-9]/.test(password));

  const strengthLabels = [
    "Very Weak",
    "Weak",
    "Fair",
    "Strong",
    "Very Strong"
  ];

  const strengthColors = [
    "#dc2626",
    "#ef4444",
    "#f59e0b",
    "#059669",
    "#047857"
  ];

  // BACKEND REGISTRATION

  const handleRegister = async (event) => {

    event.preventDefault();

    if (loading) return;

    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {

      await api.post("/auth/register", {

        username: email.trim(),
        password: password,
        role: role

      });

      alert("Registration successful!");

      navigate("/login", { replace: true });

    } catch (error) {

      if (error.response?.status === 409) {

        setError("Email already registered.");

      } else if (error.response?.status === 400) {

        setError("Invalid registration details.");

      } else if (!error.response) {

        setError(
          "Cannot connect to backend. Check API Gateway and CORS."
        );

      } else {

        setError(
          "Registration failed. Please try again."
        );

      }

    } finally {

      setLoading(false);

    }

  };

  return (

    <main className="lux-register-page">

      <div className="lux-register-container">

        {/* LEFT PREMIUM PANEL */}

        <section className="lr-info">

          <div className="lr-circle lr-circle-one" />

          <div className="lr-circle lr-circle-two" />

          {/* BRAND */}

          <Link to="/" className="lr-brand">

            <div className="lr-brand-icon">

              <GraduationCap size={29} />

            </div>

            <span>AcademiaX</span>

          </Link>

          <div className="lr-badge">

            <Sparkles size={16} />

            YOUR FUTURE STARTS HERE

          </div>

          {/* EDUCATION ILLUSTRATION */}

          <div
            className="lr-visual"
            aria-hidden="true"
          >

            <div className="lr-orbit lr-orbit-one" />

            <div className="lr-orbit lr-orbit-two" />

            <div className="lr-floating lr-float-one">

              <BookOpen size={27} />

            </div>

            <div className="lr-floating lr-float-two">

              <Award size={28} />

            </div>

            <div className="lr-floating lr-float-three">

              <Sparkles size={24} />

            </div>

            <div className="lr-book-stack">

              <div className="lr-graduation-cap">

                <GraduationCap
                  size={135}
                  strokeWidth={1.3}
                />

              </div>

              <div className="lr-book lr-book-gold">

                KNOWLEDGE

              </div>

              <div className="lr-book lr-book-green">

                EXCELLENCE

              </div>

              <div className="lr-book lr-book-ivory">

                ACADEMIAX

              </div>

            </div>

          </div>

          {/* LEFT CONTENT */}

          <div className="lr-content">

            <h1>

              Build Your Future

              <span> With Confidence.</span>

            </h1>

            <h3>

              Your success story starts today.

            </h3>

            <p>

              Join AcademiaX and discover courses
              designed to help you learn, grow and
              achieve your goals.

            </p>

            <div className="lr-benefits">

              <div>

                <CheckCircle size={19} />

                Explore quality courses

              </div>

              <div>

                <CheckCircle size={19} />

                Learn from expert instructors

              </div>

              <div>

                <CheckCircle size={19} />

                Build industry-ready skills

              </div>

              <div>

                <CheckCircle size={19} />

                Secure account registration

              </div>

            </div>

          </div>

          <div className="lr-panel-footer">

            LEARN TODAY. LEAD TOMORROW.

          </div>

        </section>

        {/* RIGHT REGISTRATION PANEL */}

        <section className="lr-form-panel">

          <div className="lr-card">

            <div className="lr-user-icon">

              <UserPlus size={29} />

            </div>

            <span className="lr-small-title">

              START YOUR JOURNEY

            </span>

            <h1>Create Account</h1>

            <p className="lr-description">

              Join the AcademiaX learning community.

            </p>

            {/* ERROR MESSAGE */}

            {error && (

              <div
                className="lr-error"
                role="alert"
              >

                <AlertCircle size={19} />

                <span>{error}</span>

              </div>

            )}

            <form onSubmit={handleRegister}>

              {/* FULL NAME */}

              <label htmlFor="register-name">

                Full Name

              </label>

              <div className="lr-input-wrapper">

                <User size={19} />

                <input
                  id="register-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  autoComplete="name"
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  required
                />

              </div>

              {/* EMAIL */}

              <label htmlFor="register-email">

                Email Address

              </label>

              <div className="lr-input-wrapper">

                <Mail size={19} />

                <input
                  id="register-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  autoComplete="email"
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

              {/* PASSWORD */}

              <label htmlFor="register-password">

                Password

              </label>

              <div className="lr-input-wrapper">

                <Lock size={19} />

                <input
                  id="register-password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Create a password"
                  value={password}
                  autoComplete="new-password"
                  minLength={8}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="lr-password-toggle"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >

                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }

                </button>

              </div>

              {/* PASSWORD STRENGTH */}

              {password && (

                <div className="lr-strength">

                  <div className="lr-strength-bars">

                    {[1, 2, 3, 4].map((level) => (

                      <div
                        key={level}
                        style={{
                          backgroundColor:
                            level <= passwordStrength
                              ? strengthColors[
                                  passwordStrength
                                ]
                              : "#e2e8e4"
                        }}
                      />

                    ))}

                  </div>

                  <p
                    style={{
                      color:
                        strengthColors[
                          passwordStrength
                        ]
                    }}
                  >

                    Password Strength:{" "}

                    {strengthLabels[
                      passwordStrength
                    ]}

                  </p>

                </div>

              )}

              {/* CONFIRM PASSWORD */}

              <label htmlFor="register-confirm">

                Confirm Password

              </label>

              <div className="lr-input-wrapper">

                <Lock size={19} />

                <input
                  id="register-confirm"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  autoComplete="new-password"
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="lr-password-toggle"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >

                  {showConfirmPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }

                </button>

              </div>

              {/* PASSWORD MATCH */}

              {confirmPassword && (

                <p
                  className={
                    password === confirmPassword
                      ? "lr-password-match"
                      : "lr-password-mismatch"
                  }
                  aria-live="polite"
                >

                  {password === confirmPassword
                    ? "✓ Passwords match"
                    : "Passwords do not match"
                  }

                </p>

              )}

              {/* ACCOUNT TYPE */}

              <fieldset className="lr-role-fieldset">

                <legend>Account Type</legend>

                <div className="lr-role-options">

                  {/* STUDENT */}

                  <label
                    className={
                      role === "STUDENT"
                        ? "lr-role-card lr-role-active"
                        : "lr-role-card"
                    }
                  >

                    <input
                      type="radio"
                      name="role"
                      value="STUDENT"
                      checked={role === "STUDENT"}
                      onChange={(e) =>
                        setRole(e.target.value)
                      }
                    />

                    <GraduationCap size={29} />

                    <strong>Student</strong>

                    <small>Start learning</small>

                  </label>

                  {/* INSTRUCTOR */}

                  <label
                    className={
                      role === "INSTRUCTOR"
                        ? "lr-role-card lr-role-active"
                        : "lr-role-card"
                    }
                  >

                    <input
                      type="radio"
                      name="role"
                      value="INSTRUCTOR"
                      checked={role === "INSTRUCTOR"}
                      onChange={(e) =>
                        setRole(e.target.value)
                      }
                    />

                    <Presentation size={29} />

                    <strong>Instructor</strong>

                    <small>Share knowledge</small>

                  </label>

                </div>

              </fieldset>

              {/* TERMS AND CONDITIONS */}

              <label className="lr-terms">

                <input
                  type="checkbox"
                  required
                />

                <span>

                  I agree to the Terms & Conditions
                  and Privacy Policy.

                </span>

              </label>

              {/* CREATE ACCOUNT BUTTON */}

              <button
                type="submit"
                className="lr-submit"
                disabled={loading}
              >

                {loading ? (

                  <>

                    <LoaderCircle
                      size={21}
                      className="lr-spinner"
                    />

                    Creating Account...

                  </>

                ) : (

                  <>

                    Create Account

                    <ArrowRight size={21} />

                  </>

                )}

              </button>

            </form>

            {/* SIGN IN */}

            <div className="lr-divider">

              <span>ALREADY A MEMBER?</span>

            </div>

            <Link
              to="/login"
              className="lr-signin"
            >

              Sign In

              <ArrowRight size={19} />

            </Link>

            <div className="lr-security">

              <ShieldCheck size={18} />

              Secure Account Registration

            </div>

            <Link to="/" className="lr-back-home">

              ← Back to Home

            </Link>

          </div>

        </section>

      </div>

    </main>

  );

}

export default Register;