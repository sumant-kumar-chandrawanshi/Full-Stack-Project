import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Search courses..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>Search</button>
    </form>
  );
};

const styles = {
  form: { display: "flex" },
  input: {
    padding: "0.3rem 0.5rem",
    borderRadius: "4px 0 0 4px",
    border: "1px solid #94a3b8",
    width: "220px",
  },
  button: {
    border: "none",
    backgroundColor: "#38bdf8",
    color: "white",
    padding: "0.3rem 0.7rem",
    borderRadius: "0 4px 4px 0",
    cursor: "pointer",
  },
};

export default SearchBar;
