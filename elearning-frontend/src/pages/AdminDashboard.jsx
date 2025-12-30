import { useState, useEffect } from "react";
import api from "../services/api";

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    category: "",
    shortDescription: "",
    syllabus: "",
    level: "",
    language: ""
  });

  const loadCourses = async () => {
    const res = await api.get("/courses");
    setCourses(res.data);
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async () => {
    await api.post("/admin/courses", form);
    loadCourses();
  };

  const handleDelete = async (id) => {
    await api.delete(`/admin/courses/${id}`);
    loadCourses();
  };

  return (
    <div style={{ padding: "1rem", color: "white" }}>
      <h2>Admin Dashboard</h2>

      <h3>Create Course</h3>
      <input name="title" placeholder="Title" onChange={handleChange} />
      <input name="category" placeholder="Category" onChange={handleChange} />
      <input name="shortDescription" placeholder="Short Description" onChange={handleChange} />
      <input name="syllabus" placeholder="Syllabus" onChange={handleChange} />
      <input name="level" placeholder="Level" onChange={handleChange} />
      <input name="language" placeholder="Language" onChange={handleChange} />
      <button onClick={handleCreate}>Create</button>

      <h3>All Courses</h3>
      <ul>
        {courses.map((c) => (
          <li key={c.id}>
            {c.title}
            <button onClick={() => handleDelete(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
