import React, { useState } from "react";
import "./Menu.css";
import { useEffect } from "react";
import {useNavigate, useParams} from "react-router-dom"
import Firebase from "../Firebase";
function Menu() {
  const navigate = useNavigate()
  const [menus,setmenus] = useState({})
  const {id} = useParams()
  useEffect(function(){
    Firebase.child("menus").child(id).on("value",function(snap){
      if(snap.val())
      {
        setmenus(snap.val())
      }
      else
      {
        setmenus({})
      }
    })
     
  },[id])
  
  const [obj,setObj] = useState({
    name:"",
    price:"",
    category:"",
    image:""
  })
  const set = (e) => {
    setObj({ ...obj, [e.target.name]: e.target.value });
  };

  function handleImage(e)
  {
    const file = e.target.files[0]
    if(file)
    {
      const ext = file.type.split("/")
      if(ext[0]=="image")
      {
        if(ext[1]=="jpeg" || ext[1]=="jpg" || ext[1]=="png" || ext[1]=="PNG")
        {
          const reader = new FileReader()
          reader.readAsDataURL(file)
          reader.onload=function(){
            setObj({...obj,"image":reader.result})
          }
        }
        else 
        {
          alert("Only jpeg,jpg and png images are supported")
        }
      }
      else
      {
        alert("Only image supported")
      }
    } 
    else 
    {
      alert("Plz upload menu image")
    }
  }

  function handleSubmit(e)
  {
    e.preventDefault()
    if(obj.name && obj.price && obj.category && obj.image)
    {
      Firebase.child("menus").child(id).push(obj,function(err){
        if(err) alert("Network Slow")
        else alert("Menu uploaded")
      })
    }
    else
    {
      alert("Field are empty")
    }
  }
  function handleDelete(key){
    Firebase.child("menus").child(id).child(key).remove(function(err){
      if(err) alert("Network Slow")
      else alert("Menu deleted")
    })
    
  }
  return (
    <div className="menu-container">
      <form className="menu-form">
        <h2 className="form-title">Add Menu Item</h2>
        <input type="text" name="name" placeholder="Item Name" value={obj.name} onChange={set} required/>
        <input type="text" name="category" placeholder="Category" value={obj.category} onChange={set} required/>
        <input type="number" name="price" placeholder="Price" value={obj.price} onChange={set} required/>
        <input type="file" name="image" accept="image/*" onChange={handleImage}/>
        <button type="submit" onClick={handleSubmit}> Add Item</button>
      </form>

      {/* Display Menu Items */}
      <div className="menu-list">
        {
          Object.keys(menus).map(function(key,index){
            return(
              <div key={index} className="menu-card">
              <img src={menus[key].image} alt={menus[key].name} className="menu-img" />
              <h3>{menus[key].name}</h3>
              <p><b>Category:</b> {menus[key].category}</p>
              <p><b>Price:</b> ₹{menus[key].price}</p>
              <div className="menu-actions">
                <button className="edit-btn">Edit</button>
                <button className="delete-btn" onClick={()=>handleDelete(key)}>Delete</button>
              </div>
              </div>
            )
          })
        }
      </div>
    </div>
  );
}

export default Menu