import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";

const AdminEditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState({ title: "", description: "" });

  useEffect(() => {
    api.get(`/admin/courses/${id}`).then(res => setCourse(res.data));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/admin/courses/${id}`, course);
    navigate("/admin");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={course.title}
        onChange={(e) => setCourse({ ...course, title: e.target.value })}
      />
      <textarea
        value={course.description}
        onChange={(e) => setCourse({ ...course, description: e.target.value })}
      />
      <button type="submit">Update</button>
    </form>
  );
};

export default AdminEditCourse;
