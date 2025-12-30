import { useCourseContext } from "../../context/CourseContext";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const { courses } = useCourseContext();

  const categories = Array.from(new Set(courses.map((c) => c.category))).filter(Boolean);

  return (
    <aside style={styles.sidebar}>
      <h3 style={styles.heading}>Courses</h3>
      <div style={styles.section}>
        <strong>Categories</strong>
        <ul style={styles.list}>
          {categories.map((cat) => (
            <li key={cat}>{cat}</li>
          ))}
        </ul>
      </div>
      <div style={styles.section}>
        <strong>All Courses</strong>
        <ul style={styles.list}>
          {courses.map((course) => (
            <li key={course.id}>
              <Link style={styles.link} to={`/courses/${course.id}`}>
                {course.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: "250px",
    backgroundColor: "#0f172a",
    color: "#e5e7eb",
    padding: "1rem",
    height: "calc(100vh - 56px)", // exclude navbar height
    overflowY: "auto",
  },
  heading: { marginBottom: "0.8rem" },
  section: { marginBottom: "1rem" },
  list: { listStyle: "none", padding: 0, margin: 0 },
  link: { color: "#38bdf8", textDecoration: "none", fontSize: "0.9rem" },
};

export default Sidebar;
