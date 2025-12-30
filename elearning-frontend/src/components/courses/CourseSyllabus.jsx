const CourseSyllabus = ({ syllabus }) => {
  if (!syllabus) return null;
  const topics = syllabus.split(",").map((s) => s.trim());

  return (
    <div style={styles.container}>
      <h3>Syllabus</h3>
      <ol>
        {topics.map((topic, idx) => (
          <li key={idx}>{topic}</li>
        ))}
      </ol>
    </div>
  );
};

const styles = {
  container: {
    marginTop: "1rem",
    padding: "1rem",
    backgroundColor: "#020617",
    borderRadius: "6px",
    color: "#e5e7eb",
  },
};

export default CourseSyllabus;
