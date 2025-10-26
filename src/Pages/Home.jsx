import React, { useEffect, useState } from "react";
import "./Home.css";
import {useNavigate} from "react-router-dom"
import Firebase from "../Firebase";
function Home() {
  const [users, setUsers] = useState({});
  const navigate = useNavigate()
  useEffect(function(){
    Firebase.child("users").on("value",function(snap){
      if(snap.val())
      {
        setUsers(snap.val())
      }
      else
      {
        setUsers({})
      }
    })
  },[])
  function handleNavigate(key){
    navigate("/foodmenu/"+key)
  }

  return (
    <div className="users-container">
      <h2 className="page-title">Registered Users</h2>
      <div className="users-list"> 
      {
        Object.keys(users).map(function(key,index){          
          return(
            <div onClick={()=>handleNavigate(key)} key={index} style={{cursor:"pointer"}} className="user-card">
              <h3>{users[key].businessName}</h3>
              <p><b>Name:</b> {users[key].name}</p>
              <p><b>Email:</b> {users[key].email}</p>
              <p><b>Phone:</b> {users[key].phone}</p>
            </div>
          )
        })
      }
      </div>
    </div>
  );
}

export default Home;