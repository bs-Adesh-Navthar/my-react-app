import { useActionState, useState } from "react"

const UseActionStateHook = () => {
    // Using useState
    // const [nameErr, setNameErr] = useState();
    // const [passwordErr, setPasswordErr] = useState();

    // const handleName = (event) => {
    //     // console.log(event.target.value)
    //     if (event.target.value.length > 5) {
    //         setNameErr("Please enter valid name.")
    //     } else {
    //         setNameErr()
    //     }
    // }
    // const handlePassword = (event) => {
    //     let regex = /^[A-Z0-9]+$/i;
    //     if (!regex.test(event.target.value)) {
    //         setPasswordErr("Special characters are not allowed.")
    //     } else {
    //         setPasswordErr()
    //     }
    // }

    // Using ActionStateHook

    const handleSubmit = async (previousData, formData) => {
        // console.log("called")
        let name = formData.get("name")
        let password = formData.get("password")
        let regex = /^[A-Z0-9]+$/i;

        if (name.length > 5) {
            return { error: "Name error." }
        } else if (!regex.test(password)) {
            return { error: "Password Error.",name, password }
        } else{
            return {message: "Login Successful.",name, password}
        }


        // await new Promise(res => setTimeout(res, 2000))

        // if (name && password) {
        //     return { message: "Form Submitted Successfully!", name, password }
        // } else {
        //     return { error: "Please fill all the fields!", name, password }
        // }
    }

    const [data, action, pending] = useActionState(handleSubmit, undefined)


    return (
        <div className="text-center fw-bold">
            <h1 className="m-5">Use of useActionState</h1>
            <form action={action}>
                <div>
                    <div>
                        <input type="text" defaultValue={data?.name} name="name" className="mt-3 px-2" placeholder="Name" />
                    </div>
                    {/* {nameErr &&
                        <div>
                            <span className="text-danger">{nameErr}</span>
                        </div>
                    } */}
                    <div>
                        <input type="password" defaultValue={data?.password} name="password" className="mt-3 px-2" placeholder="Password" autoComplete="password" />
                    </div>
                    {/* {passwordErr &&
                        <div>
                            <span className="text-danger">{passwordErr}</span>
                        </div>
                    } */}
                    <button disabled={pending} className="mt-3">{pending ? "Submiting..." : "Submit"}</button>
                </div>
            </form>

            {data?.message && (
                <div>
                    <h3 className="text-success mt-3">{data.message}</h3>
                    <h3>Name: {data.name}</h3>
                    <h3>Password: {data.password}</h3>
                </div>
            )}
            {data?.error && <h3 className="text-danger mt-3">{data.error}</h3>}
        </div>
    )
}

export default UseActionStateHook