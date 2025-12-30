import { useCourseContext } from "../context/CourseContext";
import CourseCard from "../components/courses/CourseCard";

const CoursesPage = () => {
  const { courses, loading } = useCourseContext();

  if (loading) return <div style={{ padding: "1rem", color: "#e5e7eb" }}>Loading courses...</div>;

  return (
    <div style={styles.container}>
      <h2>All Courses</h2>
      {courses.length === 0 && <p>No courses found.</p>}
      <div style={styles.grid}>
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "1.5rem",
    color: "#e5e7eb",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "1rem",
    marginTop: "1rem",
  },
};

export default CoursesPage;
