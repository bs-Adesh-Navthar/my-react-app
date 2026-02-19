import { useState } from "react"

function StateEvent() {
    const [name, setName] = useState('')
    const [password, setPassword] = useState('')
    const [email, setEmail] = useState('')

    return (
        <div className="text-center fw-bold">
            <h1 className="m-5">State Manager Component</h1>
            <form >
                <div>
                    <input type="text" value={name} className="mt-3" onChange={(event) => setName(event.target.value)} placeholder="Name" /><br></br>
                    <input type="password" value={password} className="mt-3" onChange={(event) => setPassword(event.target.value)} placeholder="Password" /><br></br>
                    <input type="email" value={email} className="mt-3" onChange={(event) => setEmail(event.target.value)} placeholder="Email" /><br></br>
                    <button className="mt-3">Submit</button>
                </div>
            </form>
            {name && (
                <h2 className="mt-3">Name: {name}</h2>
            )}
            {password && (
                <h2 className="mt-3">Password: {password}</h2>
            )}
            {email && (
                <h2 className="mt-3">Email: {email}</h2>
            )}
            <button className="mt-3" onClick={()=>{setName(''),setEmail(''),setPassword('')}}>Clear All</button>
        </div>
    )
}

export default StateEvent