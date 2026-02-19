import { useState, useRef, useEffect } from "react"

const DerivedState = () => {

    useEffect(() => {
        inputRef.current.focus()
    }, [])

    const [user, setUser] = useState("")
    const [users, setUsers] = useState([])
    const inputRef = useRef(null)

    const handleInput = (event) => {
        setUser(event.target.value)
    }

    const handleAddUsers = () => {
        if (user.trim() === "") return
        setUsers([...users, user])
        setUser("")
        inputRef.current.focus()

    }

    const total = users.length
    const lastUser = users[users.length - 1]
    const uniqueUsers = [...new Set(users)].length

    return (
        <div>
            <h1>Derived State</h1>
            <h4>Total users: {total}</h4>
            <h4>Unique users: {uniqueUsers}</h4>
            <h4>Last user: {lastUser}</h4>
            <input className="px-2" ref={inputRef} onChange={handleInput} value={user} type="text" placeholder="Enter Name" />
            <button type="submit" onClick={handleAddUsers} >Add User</button>
            <h4>Users:</h4>
            {users && users.map((item, index) => (
                <h5 key={index}>{item}</h5>
            ))}
        </div>
    )
}

export default DerivedState