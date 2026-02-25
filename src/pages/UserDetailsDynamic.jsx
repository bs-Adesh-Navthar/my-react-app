import { useParams } from "react-router-dom"

export default function UserDetails (){
    const data = useParams();

    return(
    <div>
        <h1>User Details Dynamic Page</h1>

        <h3>ID: {data.id}</h3>
        <h3>Name: {data.id}</h3>
    </div>
    )
}