import { useState } from "react"

const Counter = () => {
    const [count, setCount] = useState(0)
    // const [rcount, setRCount] = useState(10)

    return (
        <div>
            <h1>State Counter: {count}</h1>
            {/* <h1>State Counter: {rcount}</h1> */}
            <button onClick={() => setCount(count + 1)}>Counter +</button>
            <button onClick={() => setCount(count - 1)}>Counter -</button>
        </div>
    )
}

export default Counter