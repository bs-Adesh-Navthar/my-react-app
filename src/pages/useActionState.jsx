import { useActionState } from "react"

const UseActionStateHook = () => {
    const handleSubmit = async(previousData,formData) => {
        let name= formData.get("name")
        let password= formData.get("password")

        await new Promise(res => setTimeout(res,2000))
        // console.log(name,password) 

        if(name && password){
            return {message:"Form Submitted Successfully!",name,password}
        }else{
            return {error:"Please fill all the fields!",name,password}
        }
    }
    
    const[data,action,pending] = useActionState(handleSubmit,undefined)

    return (
        <div className="text-center fw-bold">
            <h1 className="m-5">Use of useActionState</h1>
            <form action={action}>
                <div>
                    <input type="text" defaultValue={data?.name} name="name" className="mt-3 px-2" placeholder="Name" /><br></br>
                    <input type="password" defaultValue={data?.password} name="password" className="mt-3 px-2" placeholder="Password" autoComplete="password" /><br></br>
                    <button disabled={pending} className="mt-3">{pending?"Submiting...":"Submit"}</button>
                </div>
            </form>

            {data?.message &&(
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