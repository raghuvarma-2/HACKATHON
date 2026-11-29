import {
  User,
  Mail,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  LogOut
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

function Profile() {

  const navigate = useNavigate();

  const name = localStorage.getItem("name") || "Student";
  const email = localStorage.getItem("email") || "Not available";
  const role = localStorage.getItem("role") || "Not available";
  const token = localStorage.getItem("token");

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("role");

    window.dispatchEvent(new Event("authChange"));

    navigate("/login");

  };

  if (!token) {
    return (
      <div className="profile-page">

        <div className="profile-card">

          <User size={50} />

          <h2>Please Login</h2>

          <p>Login to access your profile.</p>

          <Link to="/login" className="profile-button">
            Login
          </Link>

        </div>

      </div>
    );
  }

  return (
    <div className="profile-page">

      <div className="profile-card">

        {/* PROFILE HEADER */}

        <div className="profile-avatar">
          <User size={45} />
        </div>

        <h1>My Profile</h1>

        <p>Manage your AcademiaX account</p>

        {/* PROFILE DETAILS */}

        <div className="profile-details">

          <div className="profile-item">

            <User size={23} />

            <div>
              <span>Full Name</span>
              <h3>{name}</h3>
            </div>

          </div>

          <div className="profile-item">

            <Mail size={23} />

            <div>
              <span>Email Address</span>
              <h3>{email}</h3>
            </div>

          </div>

          <div className="profile-item">

            <GraduationCap size={23} />

            <div>
              <span>Account Role</span>
              <h3>{role}</h3>
            </div>

          </div>

          <div className="profile-item">

            <ShieldCheck size={23} />

            <div>
              <span>Session Status</span>
              <h3>Logged In</h3>
            </div>

          </div>

        </div>

        {/* PROFILE BUTTONS */}

        <div className="profile-actions">

          <Link
            to="/my-courses"
            className="profile-button"
          >
            <BookOpen size={19} />
            My Courses
          </Link>

          <button
            className="profile-logout"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            Sign Out
          </button>

        </div>

      </div>

    </div>
  );
}

export default Profile;