import { useState } from "react"

function Operations(){
    const [car, setCar] = useState("MG")
    function onclick(){
        setCar('BMW')
    }

    return (
        <div>
            <h1>{car}</h1>
            <button onClick={ ()=>onclick()}>Button</button>
        </div>
    )
}

export default Operations