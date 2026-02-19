import { useEffect, useState } from "react"

const Counter = () => {
    const [count, setCount] = useState(0)
    const [data, setData] = useState(0)
    useEffect(() => {
        console.log("mounting phase only")
    }, [])

    return (
        <div>
            <h1 className="m-5">Counter: {count}</h1>
            <h1 className="m-5">Data: {data}</h1>
            <button className="btn btn-primary m-3 bg-dark" onClick={() => setCount(count + 1)}>Increment +</button>
            <button className="btn btn-primary m-3 bg-dark" onClick={() => setData(data - 1)}>Decrement -</button>
        </div>
    )
}

export default Counter