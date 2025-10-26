 import React, { useState } from "react";
import "./Login.css";
import {Link, useNavigate} from "react-router-dom"
import Firebase from "../Firebase";
function Login() {
  const [obj, setObj] = useState({
    email: "",
    password: "",
  });
  const [error,setError] = useState("")
  const navigate = useNavigate()

  const set = (e) => {
    setObj({ ...obj, [e.target.name]: e.target.value });
  };

  function handleSubmit (e){
    e.preventDefault()
    setError("")
    if(obj.email && obj.password){
      Firebase.child("users").orderByChild("email").equalTo(obj.email).once("value",function(snap){
        if(snap.val()){
         const data = snap.val()
         const allkeys = Object.keys(data)
         const result = data[allkeys[0]]
         if(result.password==obj.password){
          // alert("Login Successfully")
          navigate("/menu/"+allkeys[0])
         }
         else {
          setError("Invalid Password")
         }
        }
        else {
          setError("Invalid Email");
        }
      })
    } else {
      setError("Field are empty")
    }
  }
  return (
    <div className="login-container">
      <form className="login-form" >
        <h2 className="form-title">Login to Your Account</h2>
        <input type="email" name="email" placeholder="Email Address" value={obj.email} onChange={set} required/>
        <input type="password" name="password" placeholder="Password" value={obj.password} onChange={set} required/>
        {error && <p style={{color:"red",margin:"0px",marginBottom:"5px",fontSize:"15px"}}>{error}</p>}
        <button type="submit" onClick={handleSubmit}>Login</button>
        <p className="register-link">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;