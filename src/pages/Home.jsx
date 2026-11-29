import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Users,
  Trophy
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main className="fresh-home">

      {/* HERO SECTION */}

      <section className="fresh-hero">

        <div className="fresh-hero-container">

          <div className="fresh-hero-content">

            <div className="fresh-badge">
              <GraduationCap size={22} />
              Your Digital Learning Platform
            </div>

            <h1>
              Upskill Today.
              <br />
              <span>Build Tomorrow.</span>
            </h1>

            <p className="fresh-description">
              Learn anytime, anywhere.
              <br />
              Build your skills and shape your future.
            </p>

            <div className="fresh-buttons">

              <Link
                to="/courses"
                className="fresh-primary"
              >
                Explore Courses
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/register"
                className="fresh-secondary"
              >
                Get Started
              </Link>

            </div>

            <div className="fresh-trust">

              <div>
                <GraduationCap size={23} />
                <span>Quality Courses</span>
              </div>

              <div>
                <Users size={23} />
                <span>Expert Instructors</span>
              </div>

              <div>
                <ShieldCheck size={23} />
                <span>Secure Learning</span>
              </div>

            </div>

          </div>

          {/* HERO ILLUSTRATION */}

          <div className="fresh-hero-visual">

            <svg
              className="fresh-education-image"
              viewBox="0 0 640 500"
              role="img"
              aria-label="Graduation cap and books"
            >

              <defs>
                <linearGradient id="greenBook">
                  <stop offset="0%" stopColor="#16a34a" />
                  <stop offset="100%" stopColor="#006b32" />
                </linearGradient>

                <linearGradient id="yellowBook">
                  <stop offset="0%" stopColor="#ffe047" />
                  <stop offset="100%" stopColor="#f5a900" />
                </linearGradient>

                <linearGradient id="graduationCap">
                  <stop offset="0%" stopColor="#45636b" />
                  <stop offset="100%" stopColor="#142c35" />
                </linearGradient>
              </defs>

              {/* BACKGROUND */}

              <circle
                cx="330"
                cy="250"
                r="210"
                fill="#dcf5e3"
              />

              <ellipse
                cx="330"
                cy="450"
                rx="245"
                ry="24"
                fill="#087c3d"
                opacity="0.13"
              />

              {/* LEAVES */}

              <path
                d="M480 310 Q470 145 568 80 Q605 190 480 310"
                fill="#16a34a"
              />

              <path
                d="M490 320 Q555 190 625 215 Q620 300 490 320"
                fill="#22c55e"
              />

              <path
                d="M160 340 Q30 310 35 240 Q130 215 160 340"
                fill="#4ade80"
              />

              <path
                d="M145 300 Q50 190 90 150 Q180 180 145 300"
                fill="#16a34a"
              />

              {/* GREEN BOOK */}

              <g transform="rotate(-8 320 360)">

                <rect
                  x="110"
                  y="300"
                  width="435"
                  height="125"
                  rx="30"
                  fill="url(#greenBook)"
                />

                <rect
                  x="110"
                  y="315"
                  width="365"
                  height="94"
                  rx="18"
                  fill="#fffdf4"
                />

                <path
                  d="M130 340 H450 M130 359 H450 M130 378 H450"
                  stroke="#dce5dc"
                  strokeWidth="3"
                />

                <path
                  d="M110 310 H465 Q500 310 500 360
                     T465 415 H110"
                  fill="none"
                  stroke="#079447"
                  strokeWidth="13"
                  strokeLinecap="round"
                />

              </g>

              {/* YELLOW BOOK */}

              <g transform="rotate(7 330 280)">

                <rect
                  x="150"
                  y="220"
                  width="400"
                  height="112"
                  rx="30"
                  fill="url(#yellowBook)"
                />

                <rect
                  x="160"
                  y="233"
                  width="320"
                  height="84"
                  rx="18"
                  fill="#fffdf5"
                />

                <path
                  d="M180 255 H455 M180 274 H455 M180 293 H455"
                  stroke="#eee7d7"
                  strokeWidth="3"
                />

                <path
                  d="M160 225 H470 Q502 225 502 275
                     T470 325 H160"
                  fill="none"
                  stroke="#ffca18"
                  strokeWidth="12"
                  strokeLinecap="round"
                />

              </g>

              {/* GRADUATION CAP */}

              <path
                d="M222 120 V210 Q320 265 423 210 V120 Z"
                fill="#19343b"
              />

              <path
                d="M105 112 L320 35 L540 112 L320 195 Z"
                fill="#142c35"
              />

              <path
                d="M105 100 L320 23 L540 100 L320 183 Z"
                fill="url(#graduationCap)"
              />

              <ellipse
                cx="320"
                cy="100"
                rx="17"
                ry="10"
                fill="#53727a"
              />

              {/* CAP TASSEL */}

              <path
                d="M330 101 L450 130 V218"
                fill="none"
                stroke="#ffc928"
                strokeWidth="8"
                strokeLinecap="round"
              />

              <circle
                cx="450"
                cy="215"
                r="10"
                fill="#ffbf00"
              />

              <path
                d="M443 222 L435 263 Q450 274 465 263 L457 222 Z"
                fill="#ffc928"
              />

            </svg>

          </div>

        </div>

        {/* GREEN WAVES */}

        <svg
          className="fresh-wave"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          aria-hidden="true"
        >

          <path
            fill="#d1f5dc"
            d="M0,20 C250,220 500,160 760,100
               C1050,20 1150,190 1440,30
               L1440,180 L0,180 Z"
          />

          <path
            fill="#a7e8b6"
            d="M0,110 C300,220 540,170 800,110
               C1100,30 1200,100 1440,0
               L1440,180 L0,180 Z"
          />

        </svg>

      </section>

      {/* STATISTICS */}

      <section className="fresh-stats">

        <div className="fresh-stat">
          <BookOpen size={28} />
          <strong>100+</strong>
          <span>Courses</span>
        </div>

        <div className="fresh-stat">
          <Users size={28} />
          <strong>1,000+</strong>
          <span>Students</span>
        </div>

        <div className="fresh-stat">
          <GraduationCap size={28} />
          <strong>50+</strong>
          <span>Instructors</span>
        </div>

        <div className="fresh-stat">
          <Trophy size={28} />
          <strong>95%</strong>
          <span>Success Rate</span>
        </div>

      </section>

      {/* FEATURES */}

      <section className="fresh-features-section">

        <div className="fresh-section-heading">

          <span>WHY ACADEMIAX</span>

          <h2>Learn. Grow. Succeed.</h2>

          <p>
            Everything you need to achieve your learning goals.
          </p>

        </div>

        <div className="fresh-features">

          <div className="fresh-feature-card">

            <div className="fresh-feature-icon">
              <BookOpen size={30} />
            </div>

            <h3>Quality Courses</h3>

            <p>
              Explore practical courses designed
              to improve your skills.
            </p>

          </div>

          <div className="fresh-feature-card">

            <div className="fresh-feature-icon">
              <GraduationCap size={30} />
            </div>

            <h3>Expert Instructors</h3>

            <p>
              Learn from experienced instructors
              and industry professionals.
            </p>

          </div>

          <div className="fresh-feature-card">

            <div className="fresh-feature-icon">
              <ShieldCheck size={30} />
            </div>

            <h3>Secure Learning</h3>

            <p>
              Access your courses through
              authenticated accounts.
            </p>

          </div>

        </div>

      </section>

      {/* CALL TO ACTION */}

      <section className="fresh-cta">

        <div>

          <span>START YOUR JOURNEY</span>

          <h2>Ready to Start Learning?</h2>

          <p>
            Take the next step towards your future
            with AcademiaX.
          </p>

        </div>

        <Link
          to="/register"
          className="fresh-cta-button"
        >
          Create Account
          <ArrowRight size={20} />
        </Link>

      </section>

    </main>
  );
}

export default Home;