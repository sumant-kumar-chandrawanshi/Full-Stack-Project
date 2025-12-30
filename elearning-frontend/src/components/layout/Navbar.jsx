import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCourseContext } from "../../context/CourseContext";
import { useAuth } from "../../context/AuthContext";
import SearchBar from "../common/SearchBar";

const Navbar = () => {
  const { setSearchTerm, reloadCourses } = useCourseContext();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (value) => {
    setSearchTerm(value);
    reloadCourses(value);
    navigate("/courses");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/" style={styles.logo}>
          E-Learn
        </Link>
        <NavLink to="/tutorials" style={styles.link}>
          Tutorials
        </NavLink>
        <NavLink to="/exercises" style={styles.link}>
          Exercises
        </NavLink>
        <NavLink to="/certifications" style={styles.link}>
          Certifications
        </NavLink>
        <NavLink to="/references" style={styles.link}>
          References
        </NavLink>
      </div>

      <div style={styles.center}>
        <SearchBar onSearch={handleSearch} />
      </div>

      <div style={styles.right}>
        <NavLink to="/about" style={styles.link}>
          About
        </NavLink>

        {isAuthenticated ? (
          <>
            <span style={styles.username}>{user?.username}</span>

            <NavLink to="/profile" style={styles.link}>
              Profile
            </NavLink>

            <NavLink to="/settings" style={styles.link}>
              Settings
            </NavLink>

            {/* ✅ Admin link visible only for admin users */}
            {user?.roles?.includes("ROLE_ADMIN") && (
              <NavLink to="/admin" style={styles.link}>
                Admin
              </NavLink>
            )}

            <button style={styles.logoutBtn} onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" style={styles.link}>
              Login
            </NavLink>
            <NavLink to="/register" style={styles.link}>
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.5rem 1rem",
    backgroundColor: "#1e293b",
    color: "#f9fafb",
  },
  username: { fontSize: "0.85rem", color: "#a5b4fc" },
  logoutBtn: {
    border: "none",
    backgroundColor: "#ef4444",
    color: "white",
    padding: "0.2rem 0.6rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.8rem",
  },
  left: { display: "flex", gap: "1rem", alignItems: "center" },
  center: { flex: 1, display: "flex", justifyContent: "center" },
  right: { display: "flex", gap: "1rem", alignItems: "center" },
  logo: {
    color: "#38bdf8",
    fontWeight: "bold",
    textDecoration: "none",
    fontSize: "1.2rem",
  },
  link: { color: "#e5e7eb", textDecoration: "none", fontSize: "0.95rem" },
};

export default Navbar;
