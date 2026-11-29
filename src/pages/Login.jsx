import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  Award,
  CheckCircle,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import api from "../api/axios";
import "./Login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // BACKEND LOGIN API

  const handleLogin = async (event) => {

    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {

      const response = await api.post("/auth/login", {

        username: email.trim(),
        password: password

      });

      const data = response.data;

      if (!data?.token) {
        throw new Error("JWT token not received");
      }

      // STORE JWT TOKEN

      localStorage.setItem("token", data.token);

      // STORE USER EMAIL

      localStorage.setItem("email", email.trim());

      // STORE USER ROLE IF AVAILABLE

      if (data.role) {
        localStorage.setItem("role", data.role);
      }

      // NOTIFY NAVBAR

      window.dispatchEvent(new Event("authChange"));

      // REDIRECT TO DASHBOARD

      navigate("/dashboard", { replace: true });

    } catch (error) {

      console.error(
        "Login error:",
        error.response?.status,
        error.message
      );

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {

        setError("Invalid email or password.");

      } else if (error.response?.status === 400) {

        setError("Invalid login details.");

      } else if (error.response?.status === 404) {

        setError("Login API endpoint not found.");

      } else if (error.response?.status === 503) {

        setError("Authentication service is unavailable.");

      } else if (error.response?.status === 500) {

        setError("Backend server error. Check STS console.");

      } else if (!error.response && error.request) {

        setError(
          "Cannot connect to backend. Check API Gateway and CORS."
        );

      } else {

        setError(error.message || "Login failed.");

      }

    } finally {

      setLoading(false);

    }

  };

  return (

    <main className="lux-login-page">

      <div className="lux-login-container">

        {/* LEFT PREMIUM PANEL */}

        <section className="lux-login-info">

          <div className="lux-bg-circle lux-circle-one" />

          <div className="lux-bg-circle lux-circle-two" />

          {/* BRAND */}

          <Link to="/" className="lux-login-brand">

            <div className="lux-brand-icon">

              <GraduationCap size={29} />

            </div>

            <span>AcademiaX</span>

          </Link>

          {/* PREMIUM BADGE */}

          <div className="lux-login-badge">

            <Sparkles size={16} />

            ELEVATE YOUR FUTURE

          </div>

          {/* EDUCATION ILLUSTRATION */}

          <div
            className="lux-login-visual"
            aria-hidden="true"
          >

            <div className="lux-orbit lux-orbit-one" />

            <div className="lux-orbit lux-orbit-two" />

            <div className="lux-floating lux-float-one">

              <BookOpen size={27} />

            </div>

            <div className="lux-floating lux-float-two">

              <Award size={28} />

            </div>

            <div className="lux-floating lux-float-three">

              <Sparkles size={24} />

            </div>

            <div className="lux-education-stack">

              <div className="lux-graduation-cap">

                <GraduationCap
                  size={125}
                  strokeWidth={1.3}
                />

              </div>

              <div className="lux-book lux-book-gold">

                KNOWLEDGE

              </div>

              <div className="lux-book lux-book-green">

                SUCCESS

              </div>

              <div className="lux-book lux-book-ivory">

                ACADEMIAX

              </div>

            </div>

          </div>

          {/* LEFT CONTENT */}

          <div className="lux-login-content">

            <h1>

              Continue Your

              <span> Learning Journey.</span>

            </h1>

            <h3>

              Learn. Grow. Achieve.

            </h3>

            <p>

              Unlock your potential, develop new
              skills and build your future with
              AcademiaX.

            </p>

            <div className="lux-login-benefits">

              <div>

                <CheckCircle size={19} />

                Access your enrolled courses

              </div>

              <div>

                <CheckCircle size={19} />

                Track your learning progress

              </div>

              <div>

                <CheckCircle size={19} />

                Secure account authentication

              </div>

            </div>

          </div>

          <div className="lux-panel-footer">

            LEARN TODAY. LEAD TOMORROW.

          </div>

        </section>

        {/* RIGHT LOGIN PANEL */}

        <section className="lux-login-form-panel">

          <div className="lux-login-card">

            <div className="lux-login-lock">

              <Lock size={29} />

            </div>

            <span className="lux-form-label">

              WELCOME BACK

            </span>

            <h1>Sign In</h1>

            <p className="lux-form-description">

              Continue your journey with AcademiaX.

            </p>

            {/* ERROR MESSAGE */}

            {error && (

              <div
                className="lux-login-error"
                role="alert"
              >

                <AlertCircle size={19} />

                <span>{error}</span>

              </div>

            )}

            <form onSubmit={handleLogin}>

              {/* EMAIL */}

              <label htmlFor="login-email">

                Email Address

              </label>

              <div className="lux-input-wrapper">

                <Mail size={20} />

                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

              {/* PASSWORD */}

              <label htmlFor="login-password">

                Password

              </label>

              <div className="lux-input-wrapper">

                <Lock size={20} />

                <input
                  id="login-password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="lux-password-toggle"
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
                    ? <EyeOff size={20} />
                    : <Eye size={20} />
                  }

                </button>

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="lux-login-submit"
                disabled={loading}
              >

                {loading ? (

                  <>

                    <LoaderCircle
                      size={21}
                      className="lux-spinner"
                    />

                    Signing In...

                  </>

                ) : (

                  <>

                    Sign In

                    <ArrowRight size={21} />

                  </>

                )}

              </button>

            </form>

            {/* DIVIDER */}

            <div className="lux-login-divider">

              <span>NEW TO ACADEMIAX?</span>

            </div>

            {/* REGISTER BUTTON */}

            <Link
              to="/register"
              className="lux-create-account"
            >

              Create Account

              <ArrowRight size={19} />

            </Link>

            {/* SECURITY MESSAGE */}

            <div className="lux-security-message">

              <ShieldCheck size={19} />

              Secure Account Authentication

            </div>

            {/* BACK HOME */}

            <Link
              to="/"
              className="lux-back-home"
            >

              ← Back to Home

            </Link>

          </div>

        </section>

      </div>

    </main>

  );

}

export default Login;