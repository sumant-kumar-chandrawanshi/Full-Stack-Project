import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div style={styles.container}>
        <h2>Profile</h2>
        <p>You are not logged in.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Profile</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Full name:</strong> {user.fullName}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Roles:</strong> {user.roles?.join(", ")}</p>
    </div>
  );
};

const styles = { container: { padding: "1.5rem", color: "#e5e7eb" } };

export default ProfilePage;
