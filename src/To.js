 import React, { useEffect, useState } from 'react';

function To() {
    // Hooks
    const [obj, setObj] = useState({
        Name: "",
        Phone: "",
        Address: ""
    });
    
    const [arr, setArr] = useState(() => {
        const savedData = localStorage.getItem("first");
        return savedData ? JSON.parse(savedData) : [];
    });
    
    const [editIndex, setEditIndex] = useState(-1); // Track editing index

    function set1(e) {
        setObj({ ...obj, [e.target.name]: e.target.value });
    }

    function save() {
        if (editIndex === -1) { // Only add new if not editing
            setArr([...arr, obj]);
            setObj({ Name: "", Phone: "", Address: "" }); // Reset form
        }
    }

    function update() {
        if (editIndex !== -1) {
            const updatedArr = [...arr];
            updatedArr[editIndex] = obj; // Update existing record
            setArr(updatedArr);
            setObj({ Name: "", Phone: "", Address: "" }); // Reset form
            setEditIndex(-1); // Exit edit mode
        }
    }

    function demo() {
        localStorage.clear();
        setArr([]);
        setObj({ Name: "", Phone: "", Address: "" }); // Reset form
        setEditIndex(-1); // Exit edit mode
    }

    useEffect(() => {
        localStorage.setItem("first", JSON.stringify(arr));
    }, [arr]);

    function del(index) {
        const newArr = arr.filter((_, pos) => pos !== index);
        setArr(newArr);
        
        // Adjust edit index if needed
        if (index === editIndex) {
            setEditIndex(-1);
            setObj({ Name: "", Phone: "", Address: "" });
        } else if (index < editIndex) {
            setEditIndex(editIndex - 1);
        }
    }

    function edit(index) {
        const item = arr[index];
        setObj({ Name: item.Name, Phone: item.Phone, Address: item.Address });
        setEditIndex(index); // Set edit mode
    }

    return (
          
          
        <div id="enter">
            <input 
                value={obj.Name} 
                name="Name" 
                onChange={set1} 
                type="text" 
                placeholder='Enter Name:' 
            /> <br />
            <input 
                value={obj.Phone} 
                name="Phone" 
                onChange={set1} 
                type="text" 
                placeholder='Enter Phone:' 
            /> <br />
            <input 
                value={obj.Address} 
                name="Address" 
                onChange={set1} 
                type="text" 
                placeholder='Enter Address:' 
            /> <br />
            <br />
            
            {/* Conditionally show Save/Update buttons */}
            {editIndex === -1 ? (
                <button onClick={save}>Save</button>
            ) : (
                <button onClick={update}>Update</button>
            )}
            
            <button onClick={demo}>Clear All</button>
            
            {editIndex !== -1 && (
                <button onClick={() => {
                    setEditIndex(-1);
                    setObj({ Name: "", Phone: "", Address: "" });
                }}>Cancel Edit</button>
            )}
            
            <br />
             
            <table border="2">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Operation</th>
                    </tr>
                </thead>
                <tbody>
                    {arr.map((item, index) => (
                        <tr key={index}>
                            <td>{item.Name}</td>
                            <td>{item.Phone}</td>
                            <td>{item.Address}</td>
                            <td>
                                <img 
                                    onClick={() => del(index)} 
                                    src="breakfast/delete.webp" 
                                    alt="Delete" 
                                    style={{cursor: 'pointer', width: '20px', margin: '0 5px'}}
                                />
                                <img 
                                    onClick={() => edit(index)} 
                                    src="breakfast/edit.webp" 
                                    alt="Edit" 
                                    style={{cursor: 'pointer', width: '20px', margin: '0 5px'}}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default To ;

