import React, { useState } from "react"
import Store from "./Store"
import"./style.css"
function Restaurent(){
    var[arr,setArr]= useState(Store)
    var allCat=Store.map(function(obj){
        return obj.catogery
    }
    )
     var obj= new Set(allCat)
     allCat=[...obj]
     function set(item){
       var holder= Store.filter(function(obj){
            return obj.catogery==item
        })



        setArr(holder)

     }

    
    return(
        <div>
            <div id="row">
                {
                    allCat.map(function(item){
                        return(
                            <button onClick={() =>set(item) }>{item}</button>
                        )
                    })
                }
            </div>
            {
            arr.map(function(obj){
                return(
                    <div id ="box">
                        <img src={obj.Path} alt=""/>
                        <span>{obj.Pname}</span>
                        <span>{obj.Price}</span>
                        <br></br>
                        <span id="tittle">{obj.catogery}</span>
                        </div>
                )
            })
            }</div>
    )
}
export default Restaurent 