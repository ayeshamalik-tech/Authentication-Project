import { useState } from "react";
import { login } from "../services/authService";
import "./AuthPages.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      setMessage("Please fill in all fields");
      return;
    }

    const result = await login(email, password);

    if (result.success) {
      setMessage(result.data.message);
      setLoggedInUser(result.data.user);
    } else {
      setMessage(result.data.message);
      setLoggedInUser(null);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        {loggedInUser && (
          <div className="user-info">
            <p>Welcome, {loggedInUser.name}</p>
            <p>Email: {loggedInUser.email}</p>
          </div>
        )}

        <p className="auth-switch-text">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
}
