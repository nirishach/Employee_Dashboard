import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../../../src/utils/styles.css";
const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();


  const [user, setUser] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState("");


  const validateEmail = (email) => {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!user.username || !user.password) {
      setError("Please enter both email and password.");
      return;
    }
    if (!validateEmail(user.username)) {
      setError("Please enter a valid email address.");
      return;
    }
    // mock authentication
    login();
    navigate("/dashboard");
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f4f6f8' }}>
      <div style={{ background: 'white', padding: 32, borderRadius: 12, boxShadow: '0 2px 16px rgba(0,0,0,0.10)', minWidth: 320 }}>
        <h2 style={{ textAlign: 'center', marginBottom: 24 }}>Employee Dashboard Login</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input
            placeholder="Email"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            style={{ padding: 10, borderRadius: 4, border: '1px solid #ccc', fontSize: 16 }}
          />
          <input
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            style={{ padding: 10, borderRadius: 4, border: '1px solid #ccc', fontSize: 16 }}
          />
          <div style={{ fontSize: 12, color: '#555', marginTop: -10, marginBottom: 4 }}>
            Password must contain at least 8 characters, including uppercase, lowercase, number, and special character.
          </div>
          <button type="submit" style={{ padding: '10px 0', background: '#1976d2', color: 'white', border: 'none', borderRadius: 4, fontSize: 16, cursor: 'pointer' }}>Login</button>
          {error && <div style={{ color: 'red', marginTop: 8, textAlign: 'center' }}>{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default Login;
