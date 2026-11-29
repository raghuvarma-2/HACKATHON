import {
  BookOpen,
  GraduationCap,
  LogIn,
  UserPlus,
  LogOut,
  CheckCircle
} from "lucide-react";

import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { useState, useEffect } from "react";

function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  // CHECK LOGIN STATUS
  useEffect(() => {

    const checkLogin = () => {
      setIsLoggedIn(
        Boolean(localStorage.getItem("token"))
      );
    };

    checkLogin();

    window.addEventListener("authChange", checkLogin);
    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("authChange", checkLogin);
      window.removeEventListener("storage", checkLogin);
    };

  }, [location.pathname]);

  // SIGN OUT
  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("email");

    setIsLoggedIn(false);

    window.dispatchEvent(new Event("authChange"));

    alert("Signed out successfully");

    navigate("/login");
  };

  return (
    <header className="navbar">

      <Link to="/" className="navbar-logo">

        <div className="logo-icon">
          <GraduationCap size={24} />
        </div>

        <span>AcademiaX</span>

      </Link>

      <nav className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/courses">
          <BookOpen size={17} />
          Courses
        </Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

      </nav>

      <div className="nav-actions">

        {isLoggedIn ? (

          <>

            {/* GREEN LOGGED IN BUTTON */}

            <span className="logged-in-button">
              <CheckCircle size={17} />
              Logged In
            </span>

            {/* RED SIGN OUT BUTTON */}

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Sign Out
            </button>

          </>

        ) : (

          <>

            {/* LOGIN BUTTON */}

            <Link
              to="/login"
              className={
                location.pathname === "/login"
                  ? "login-button active-login"
                  : "login-button"
              }
            >
              <LogIn size={17} />
              Login
            </Link>

            {/* SIGN UP BUTTON */}

            <Link
              to="/register"
              className="signup-button"
            >
              <UserPlus size={17} />
              Sign Up
            </Link>

          </>

        )}

      </div>

    </header>
  );
}

export default Navbar;