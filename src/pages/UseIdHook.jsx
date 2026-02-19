import { useId } from "react"

const UseIdHook = () => {

    return (
        <div className="text-center fw-bold">
            <h1 className="m-5">Use of useActionState</h1>
            <UserForm />
            <UserForm />
            <UserForm />
            <UserForm />
        </div>
    )
}

export default UseIdHook

function UserForm() {
    const name = useId()
    const password = useId()
    const skills = useId()
    const terms = useId()
    return (
        <form >
            <label htmlFor={name}>Enter Name: </label>
            <input type="text" name={name} className="mt-3 px-2" placeholder="Name" />name: {name}<br></br>
            <label htmlFor={name}>Enter Password: </label>
            <input type="password" name={password} className="mt-3 px-2" placeholder="Password" />name: {password}<br></br>
            <label htmlFor={name}>Enter Skills: </label>
            <input type="password" name={skills} className="mt-3 px-2" placeholder="Skills" />name: {skills}<br></br>
            <label htmlFor={name}>Enter Terms: </label>
            <input type="password" name={terms} className="mt-3 px-2" placeholder="Terms" />name: {terms}<br></br>
            <button className="mt-3">Submit</button>
        </form>
    )
}