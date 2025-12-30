
const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} E-Learn Platform. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#020617",
    color: "#9ca3af",
    textAlign: "center",
    padding: "0.5rem",
  },
};

export default Footer;
