import { Button } from "react-bootstrap"
import { useFormStatus } from "react-dom"
const Login = () => {
    const handleSubmit = async () => {
        await new Promise((res) => setTimeout(res, 2000))
        // console.log("submit")
        alert("2 sec delay!")
    }
    function UserInput() {
        const { pending } = useFormStatus()
        // console.log(pending)
        return (
            <>
                <input type="text" placeholder="Username" autoComplete="username" />
                <br /><br />
                <input type="password" placeholder="Password" autoComplete="password" />
                <br />
                <Button disabled={pending} type="submit" >{pending ? "Submitting..." : "Submit"}</Button>
            </>
        )
    }
    return (
        <div>
            <h1>Login Page</h1>
            <h4>Use of useFormStatus hook in React 19</h4>
            <form action={handleSubmit} className="mt-5">
                <UserInput />
            </form>
        </div>
    )
}

export default Login