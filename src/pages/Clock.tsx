import React, { useState } from "react"
import ClockComponent from "../components/ClockComponent"

export interface ClockProps {
    color: string
}

const Clock: React.FC = () => {
    const [color, setColor] = useState < string > ("black")

    return (
        <div>
            <h1 className="m-5">Current time</h1>
            <div>
                <h5>Choose Background:</h5>
            <select className="m-3 p-2" onChange={(event) => setColor(event.target.value)}>
                <option value="black">Black</option>
                <option value="green">Green</option>
                <option value="blue">Blue</option>
                <option value="red">Red</option>
                <option value="yellow">Yellow</option>
            </select>
            </div>
            <ClockComponent color={color} />
        </div>
    )
}

export default Clock