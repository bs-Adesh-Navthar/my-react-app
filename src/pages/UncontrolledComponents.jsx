import Button from 'react-bootstrap/Button'
import { useRef } from 'react'

const UncontrolledComponents = () => {
    const usernameRef = useRef()
    const passwordRef = useRef()

    const handleSubmit = (event) => {
        event.preventDefault();
        const username = document.querySelector("#username").value
        const password = document.querySelector("#password").value

        if (username) {
            console.log("username:", username)
        }
        if (password) {
            console.log("password:", password)
        }
    }
    const handleSubmitRef = (event) => {
        event.preventDefault();
        const username = usernameRef.current.value
        const password = passwordRef.current.value

        if (username) {
            console.log("username with ref:", username)
        }
        if (password) {
            console.log("password with ref:", password)
        }
    }
    return (
        <>
            {/* Use of DOM to control input fields */}
            <div>
                <h1>Uncontrolled Component</h1>
                <form action="" method="post" onSubmit={handleSubmit}>
                    <input className="px-2" type="text" id="username" autoComplete="username" placeholder="Enter username" />
                    <br /><br />
                    <input className="px-2" type="password" id="password" autoComplete="password" placeholder="Enter password" />
                    <br />
                    <Button type="submit">Submit</Button>
                </form>
            </div>
            {/* Use of useRef to control input fields */}
            <div>
                <h1>Uncontrolled Component with useRef</h1>
                <form action="" method="post" onSubmit={handleSubmitRef}>
                    <input className="px-2" ref={usernameRef} type="text" autoComplete="username" placeholder="Enter username" />
                    <br /><br />
                    <input className="px-2" ref={passwordRef} type="password" autoComplete="password" placeholder="Enter password" />
                    <br />
                    <Button type="submit">Submit</Button>
                </form>
            </div>
        </>
    )
}

export default UncontrolledComponents