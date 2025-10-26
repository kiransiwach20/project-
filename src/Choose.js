import React, { useState } from 'react'
import Firebase from './Firebase'

const Choose = () => {
  const [image,setimage] = useState("")
  function uploadimage(e){
    const file = e.target.files[0]
    if(file){
     const ext = file.type.split("/")
     if(ext[0]=="image"){
        if(ext[1]=="jpeg" || ext[1]=="jpg" || ext[1]=="PNG" || ext[1]=="png"){
         const reader = new FileReader()
         reader.readAsDataURL(file)
         reader.onload=function(){
          setimage(reader.result);
         }
        }
        else{
          alert("only jpeg,jpg and png images are supported")
        }
     } else {
      alert("Only image supported")
     }
    }else {
      alert("Plz upload image")
    }
  }
  function save(){
    if(image){
      const obj = {"image":image}
      Firebase.child("gallery").push(obj,function(err){
        if(err) alert("Error Occured")
        else alert("Image saved")
      })
    }
    else{
      alert("Plz select image first")
    }
  }
  return (
    <div>
      <input type="file" onChange={uploadimage} />
      <button onClick={save}>Save</button>
    </div>
  )
}

export default Choose