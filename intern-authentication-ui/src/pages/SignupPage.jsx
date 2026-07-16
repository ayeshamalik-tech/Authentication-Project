import { useState } from "react";
import { signup } from "../services/authService";
import "./AuthPages.css";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !password) {
      setMessage("Please fill in all fields");
      return;
    }

    const result = await signup(name, email, password);

    if (result.success) {
      setMessage(result.data.message);
      setName("");
      setEmail("");
      setPassword("");
    } else {
      setMessage(result.data.message);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Sign Up</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
            />
          </div>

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
            Signup
          </button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch-text">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}
