import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    fullName: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(form);
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setError("Failed to register. Try another username/email.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          name="fullName"
          placeholder="Full name"
          value={form.fullName}
          onChange={handleChange}
        />
        <input
          style={styles.input}
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
        <input
          style={styles.input}
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          style={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.button} type="submit">Register</button>
      </form>
    </div>
  );
};

const styles = {
  container: { padding: "1.5rem", color: "#e5e7eb" },
  form: { display: "flex", flexDirection: "column", gap: "0.5rem", maxWidth: "300px" },
  input: { padding: "0.4rem", borderRadius: "4px", border: "1px solid #64748b" },
  button: { padding: "0.4rem", backgroundColor: "#22c55e", border: "none", color: "white", borderRadius: "4px" },
  error: { color: "#f97316", fontSize: "0.8rem" },
};

export default RegisterPage;
