import { createContext, useContext, useEffect, useState } from "react";
import { fetchCourses } from "../services/api";

const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const loadCourses = async (search = "") => {
    try {
      setLoading(true);
      const res = await fetchCourses(search);
      setCourses(res.data);
    } catch (err) {
      console.error("Error loading courses", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const value = {
    courses,
    loading,
    searchTerm,
    setSearchTerm,
    reloadCourses: loadCourses,
  };

  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>;
};

export const useCourseContext = () => useContext(CourseContext);
