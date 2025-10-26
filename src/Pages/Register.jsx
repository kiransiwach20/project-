import React, { useState } from "react";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import Firebase from "../Firebase";

function Register() {
  const [obj, setObj] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    businessName: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setObj({ ...obj, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    // Check if all fields are filled
    if (!obj.name || !obj.phone || !obj.email || !obj.password || !obj.businessName) {
      alert("All fields are required");
      return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(obj.email)) {
      alert("Please enter a valid email address");
      return false;
    }
    
    // Basic phone validation
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(obj.phone)) {
      alert("Please enter a valid 10-digit phone number");
      return false;
    }
    
    // Password strength validation
    if (obj.password.length < 6) {
      alert("Password must be at least 6 characters");
      return false;
    }
    
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    Firebase.child("users")
      .orderByChild("email")
      .equalTo(obj.email)
      .once("value", (snapshot) => {
        if (snapshot.exists()) {
          alert("User with this email already exists");
        } else {
          Firebase.child("users").push(obj, (err) => {
            if (err) {
              console.error("Firebase error:", err);
              alert("Registration failed. Please try again later.");
            } else {
              alert("User created successfully");
              setObj({
                name: "",
                phone: "",
                email: "",
                password: "",
                businessName: "",
              });
              navigate("/login");
            }
          });
        }
      });
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Create Your Account</h2>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={obj.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={obj.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={obj.password}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={obj.phone}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="businessName"
          placeholder="Business Name"
          value={obj.businessName}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;