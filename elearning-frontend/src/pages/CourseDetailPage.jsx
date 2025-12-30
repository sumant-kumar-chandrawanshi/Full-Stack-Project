import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchCourseById } from "../services/api";
import CourseSyllabus from "../components/courses/CourseSyllabus";

const CourseDetailPage = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCourse = async () => {
      try {
        setLoading(true);
        const res = await fetchCourseById(id);
        setCourse(res.data);
      } catch (err) {
        console.error("Error loading course", err);
      } finally {
        setLoading(false);
      }
    };
    loadCourse();
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div style={styles.wrapper}>Loading course...</div>;
  if (!course) return <div style={styles.wrapper}>Course not found.</div>;

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h2>{course.title}</h2>
        <button onClick={handlePrint} style={styles.printButton}>
          Print Notes
        </button>
      </div>
      <p style={styles.meta}>
        {course.category} • {course.level} • {course.language}
      </p>
      <p>{course.shortDescription}</p>
      <CourseSyllabus syllabus={course.syllabus} />
    </div>
  );
};

const styles = {
  wrapper: { padding: "1.5rem", color: "#e5e7eb" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  printButton: {
    backgroundColor: "#22c55e",
    border: "none",
    padding: "0.3rem 0.8rem",
    borderRadius: "4px",
    cursor: "pointer",
    color: "white",
  },
  meta: { fontSize: "0.9rem", color: "#9ca3af" },
};

export default CourseDetailPage;
