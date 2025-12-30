import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// attach token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchCourses = (search) => {
  return api.get("/courses", {
    params: { search: search || "" },
  });
};

export const fetchCourseById = (id) => {
  return api.get(`/courses/${id}`);
};

export const login = (username, password) => {
  return api.post("/auth/login", { username, password });
};

export const register = (payload) => {
  return api.post("/auth/register", payload);
};

export const fetchMe = () => {
  return api.get("/users/me");
};

export default api;
