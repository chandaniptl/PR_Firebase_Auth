import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate, Link } from "react-router-dom";
import "./login.css"; 

const Register = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
    mobile: ""
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleRegister = e => {
    e.preventDefault();
    setLoading(true);

    createUserWithEmailAndPassword(auth, user.email, user.password)
      .then(() => {
        alert("Account created successfully ");
        navigate("/login");
      })
      .catch(err => {
        alert(err.message);
        setLoading(false);
      });
  };

  return (
    <div className="coffee-login">
      <div className="login-box">
        <h1> Create Account</h1>
        <p>Join us for the best coffee experience</p>

        <form onSubmit={handleRegister}>
          <input
            type="email"
            name="email"
            placeholder="Email address"
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile number"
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
            {loading ? "Creating..." : "Register"}
          </button>
        </form>

        <p className="register-text">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
