import React, { useState } from 'react'

function State() {
    var [count, setCount] = useState(0)
    var [name, setName] = useState('Ram')

    function set() {
        setCount(count + 1)
    }
    function set2() {
        setCount(count - 1)
    }

    function reset(e) {
        setName(e.target.value)
    }
    return (
        <div>
            <br /><br />
            <h1>{name}</h1>
            <input onChange={reset} type="text" placeholder='Enter here' /> <br />
            <button onClick={() => set()}>+</button>
            <button onClick={set2}>-</button>
        </div>
    )
}

export default State