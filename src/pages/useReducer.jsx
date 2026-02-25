import { useReducer } from "react"
const data = {
    name: "",
    password: "",
    email: "",
    city: "",
    address: ""
}

const reducer = (data, action) => {
    // console.log(action);
    return { ...data, [action.type]: action.value }
}

export default function UseReducerHook() {
    const handleSubmit = async (previousData, formData) => {
        // console.log("called")
        let name = formData.get("name")
        let password = formData.get("password")
        let regex = /^[A-Z0-9]+$/i;

        if (name.length > 5) {
            return { error: "Name error." }
        } else if (!regex.test(password)) {
            return { error: "Password Error.", name, password }
        } else {
            return { message: "Login Successful.", name, password }
        }
    }

    const [state, dispatch] = useReducer(reducer, data)
    console.log(state);

    return (
        <div className="text-center fw-bold">
            <h1 className="m-5">Use of useReducer Hook</h1>
            <form action={handleSubmit}>
                <div>
                    <div>
                        <input type="text" defaultValue={data?.name} onChange={(event) => { dispatch({ value: event.target.value, type: "name" }) }} name="name" className="mt-3 px-2" placeholder="Name" />
                    </div>
                    <div>
                        <input type="password" defaultValue={data?.password} onChange={(event) => { dispatch({ value: event.target.value, type: "password" }) }} name="password" className="mt-3 px-2" placeholder="Password" autoComplete="password" />
                    </div>
                    <div>
                        <input type="email" defaultValue={data?.email} onChange={(event) => { dispatch({ value: event.target.value, type: "email" }) }} name="email" className="mt-3 px-2" placeholder="Email" />
                    </div>
                    <div>
                        <input type="text" defaultValue={data?.city} onChange={(event) => { dispatch({ value: event.target.value, type: "city" }) }} name="city" className="mt-3 px-2" placeholder="City" />
                    </div>
                    <div>
                        <input type="text" defaultValue={data?.address} onChange={(event) => { dispatch({ value: event.target.value, type: "address" }) }} name="address" className="mt-3 px-2" placeholder="Address" />
                    </div>
                    <button type="submit" className="mt-3">Submit</button>
                </div>
            </form>

            {state && (
                <div>
                    <h3 className="text-success mt-3">{data.message}</h3>
                    <h3>Name: {state.name}</h3>
                    <h3>Password: {state.password}</h3>
                    <h3>Email: {state.email}</h3>
                    <h3>City: {state.city}</h3>
                    <h3>Address: {state.address}</h3>
                </div>
            )}
            {data?.error && <h3 className="text-danger mt-3">{data.error}</h3>}
        </div>
    )
}
