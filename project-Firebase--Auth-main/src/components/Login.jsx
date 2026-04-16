import React, { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase/config";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";

const Login = () => {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = e => {
    e.preventDefault();
    setLoading(true);

    signInWithEmailAndPassword(auth, user.email, user.password)
      .then(() => {
        navigate("/home");
      })
      .catch(err => {
        alert(err.message);
        setLoading(false);
      });
  };

  const handleGoogleLogin = () => {
    setLoading(true);

    signInWithPopup(auth, provider)
      .then(() => {
        navigate("/home");
      })
      .catch(err => {
        alert(err.message);
        setLoading(false);
      });
  };

  return (
    <div className="coffee-login">
      <div className="login-box">
        <h1>Welcome Back</h1>
        <p>Login to enjoy your perfect coffee</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email address"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button className="login-btn" disabled={loading}>
            {loading ? "Brewing..." : "Login"}
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button
          className="google-btn"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          Continue with Google
        </button>

        <p className="register-text">
          Don’t have an account?{" "}
          <Link to="/register">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
