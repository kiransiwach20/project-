import React, { useEffect, useState } from 'react'

function Reg() {
    // Hooks
    var [obj, setObj] = useState({
        Name: "",
        Phone: "",
        Address: ""
    })


    var [arr, setArr] = useState(JSON.parse(localStorage.getItem("first")))
    function set1(e) {
        setObj({ ...obj, [e.target.name]: e.target.value })
    }
    // CRUD Operation
    // 1. create  2. Retrive  3. Update  4. Delete 
    // To-Do App
    function save() {
        setArr([...arr, obj])
    }
    function demo() {
        localStorage.clear()
        setArr([])
    }

    useEffect(function () {
        if (arr == null) {
            setArr([])
        }
        localStorage.setItem("first", JSON.stringify(arr))
    }, [arr])

    function del(index) {
        var newArr = arr.filter(function (obj, pos) {
            return pos != index
        })
        setArr(newArr)
    }

    function edit(index) {
        var x = arr[index].Name
        var y = arr[index].Phone
        var z = arr[index].Address

        var object = {
            Name: x,
            Phone: y,
            Address: z
        }
        setObj(object)

    }
    return (
        <div id="enter">
            <input value={obj.Name} name="Name" onChange={set1} type="text" placeholder='Enter Name:' /> <br />
            <input value={obj.Phone} name="Phone" onChange={set1} type="text" placeholder='Enter Phone:' /> <br />
            <input value={obj.Address} name="Address" onChange={set1} type="text" placeholder='Enter Address:' /> <br />
            <br />
            <button onClick={save}>Save</button>
            <button onClick={demo}>clear</button>
            <button>Update</button>
            <br />

             

            
            <table border="2">
                <thead>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Operation</th>
                </thead>
                <tbody>
                    {
                        arr ? arr.map(function (obj, index) {
                            return (
                                <tr>
                                    <td>{obj.Name}</td>
                                    <td>{obj.Phone}</td>
                                    <td>{obj.Address}</td>
                                    <td>
                                        
                                        <img onClick={() => del(index)} src="breakfast/delete.webp"/>
                                        <img onClick={() => edit(index)} src="breakfast/edit.webp"/>

                                    </td>


                                </tr>
                            )
                        }) : ""
                    }
                </tbody>
            </table>
            </div>
       
    )
}

export default Reg