import React, { useState } from "react";
import "./Login.css";
import {Link, useNavigate} from "react-router-dom"
import Firebase from "./Firebase";
function Login() {
  const [obj, setObj] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate()

  const set = (e) => {
    setObj({ ...obj, [e.target.name]: e.target.value });
  };

  function handleSubmit (e){
    e.preventDefault()
    if(obj.email && obj.password){
      Firebase.child("users").orderByChild("email").equalTo(obj.email).once("value",function(snap){
        if(snap.val()){
         const data = snap.val()
         const allkeys = Object.keys(data)
         const result = data[allkeys[0]]
         if(result.password==obj.password){
          alert("Login Successfully")
         }
         else {
          alert("Invalid Password")
         }
        }
        else {
          alert("Invalid Email");
        }
      })
    } else {
      alert("Field are empty")
    }
  }
  return (
    <div className="login-container">
      <form className="login-form" >
        <h2 className="form-title">Login to Your Account</h2>
        <input type="email" name="email" placeholder="Email Address" value={obj.email} onChange={set} required/>
        <input type="password" name="password" placeholder="Password" value={obj.password} onChange={set} required/>
        <button type="submit" onClick={handleSubmit}>Login</button>
        <p className="register-link">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;