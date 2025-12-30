import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div style={styles.container}>
      <h1>Welcome to E-Learn Platform</h1>
      <p>
        Learn programming, frontend, backend, and more with structured tutorials, exercises, and certifications.
      </p>
      <Link to="/courses" style={styles.button}>Browse Courses</Link>
    </div>
  );
};

const styles = {
  container: {
    padding: "1.5rem",
    color: "#e5e7eb",
  },
  button: {
    display: "inline-block",
    marginTop: "1rem",
    backgroundColor: "#38bdf8",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    color: "white",
    textDecoration: "none",
  },
};

export default HomePage;
