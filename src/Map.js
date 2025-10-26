import React, { useEffect, useState } from 'react'
import Firebase from './Firebase'
const Map = () => {
  var [obj,setobj] = useState({Name:"",
    Phone:"",
    City:""
  })
  var [data,setdata] = useState({})
  function set(e){
    setobj({...obj,[e.target.name]:e.target.value})
  }
  function save(){
    if(obj.Name && obj.Phone && obj.City){
      Firebase.child("data").push(obj,function(err){
        if(err){
          alert("Error Occcured")
        } else {
          alert("Saved")
        }
      })
      
    } else {
      alert("Field is empty")
    }
  }

  useEffect(function(){
    Firebase.child("data").on("value",function(snap){
      if(snap.val()){
        setdata(snap.val())
      } else {
        setdata({})
      }
    })

  },[])
  

  return (
    <div>
      <input type="text" onChange={set} name='Name' placeholder='ENter Name' />
      <input type="text" onChange={set} name='Phone' placeholder='Enter Phone' />
      <input type="text" onChange={set} name='City' placeholder='Enter City' />
      <button onClick={save}>Save</button>

      <br />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {
            Object.keys(data).map(function(key,index){
              return(
                <tr key={index}>
                  <td>{data[key].Name}</td>
                  <td>{data[key].Phone}</td>
                  <td>{data[key].City}</td>
                </tr>
              )
              
            })
          }
        </tbody>
      </table>
    </div>
  )
}

export default Map