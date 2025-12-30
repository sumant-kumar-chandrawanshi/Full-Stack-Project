import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CourseProvider } from "./context/CourseContext";


import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Footer from "./components/layout/Footer";

import "./styles/layout.css";
import "./App.css";

import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import TutorialsPage from "./pages/TutorialsPage";
import ExercisesPage from "./pages/ExercisesPage";
import CertificationsPage from "./pages/CertificationsPage";
import ReferencesPage from "./pages/ReferencesPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import AboutPage from "./pages/AboutPage";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { AuthProvider } from "./context/AuthContext";

import AdminDashboard from "./pages/AdminDashboard";



const App = () => {
  return (
    <AuthProvider>
      <CourseProvider>
        <Router>
          <div style={styles.app}>
            <Navbar />
            <div style={styles.body}>
              <Sidebar />
              <main style={styles.main}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/courses" element={<CoursesPage />} />
                  <Route path="/courses/:id" element={<CourseDetailPage />} />
                  <Route path="/tutorials" element={<TutorialsPage />} />
                  <Route path="/exercises" element={<ExercisesPage />} />
                  <Route
                    path="/certifications"
                    element={<CertificationsPage />}
                  />
                  <Route path="/references" element={<ReferencesPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />

                </Routes>
              </main>
            </div>
            <Footer />
          </div>
        </Router>
      </CourseProvider>
    </AuthProvider>
  );
};

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#020617", // global background color
  },
  body: {
    flex: 1,
    display: "flex",
  },
  main: {
    flex: 1,
    backgroundColor: "#020617",
    minHeight: "calc(100vh - 96px)", // navbar + footer approx
  },
};

export default App;
