import { useParams } from "react-router-dom"

export default function UserDetails (){
    const data = useParams();

    return(
    <div>
        <h1>User Details Page</h1>

        <p>By using useParams hook, we can achive dynamic routing and get dynamic data.</p>
        {/* <h3>Name: {user.name}</h3> */}
        <h3>ID: {data.id}</h3>
    </div>
    )
}