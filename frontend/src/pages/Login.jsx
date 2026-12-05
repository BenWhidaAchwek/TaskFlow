
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Pour le moment, nous testons uniquement le formulaire.
    alert("Login form submitted!");
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <span>TaskFlow</span>
        </div>

        <h1>Welcome Back</h1>
        <p className="login-subtitle">
          Sign in to continue managing your tasks.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="login-form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#" onClick={(e) => e.preventDefault()}>
              Forgot password?
            </a>
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>

        </form>

        <p className="login-register">
          Don't have an account?
          {" "}
          <Link to="/register">Create account</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
