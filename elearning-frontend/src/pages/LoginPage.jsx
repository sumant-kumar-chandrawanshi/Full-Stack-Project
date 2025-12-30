import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(form.username, form.password);
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setError("Invalid username or password");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          name="username"
          placeholder="Username"
          value={form.username}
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
        <button style={styles.button} type="submit">Login</button>
      </form>
    </div>
  );
};

const styles = {
  container: { padding: "1.5rem", color: "#e5e7eb" },
  form: { display: "flex", flexDirection: "column", gap: "0.5rem", maxWidth: "300px" },
  input: { padding: "0.4rem", borderRadius: "4px", border: "1px solid #64748b" },
  button: { padding: "0.4rem", backgroundColor: "#38bdf8", border: "none", color: "white", borderRadius: "4px" },
  error: { color: "#f97316", fontSize: "0.8rem" },
};

export default LoginPage;
