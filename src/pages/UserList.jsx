import { Link } from "react-router-dom"

export default function UserList() {
    const userData = [
        { id: 1, name: "ABC" },
        { id: 2, name: "JKL" },
        { id: 3, name: "MNO" },
        { id: 4, name: "STU" },
        { id: 5, name: "XYZ" },
        { id: 6, name: "PQR" }
    ]
    return (
        <div>
            <h1>User List Page</h1>
            {
                userData.map((item) => (
                    <div>
                        <h4>{item.name}: {item.id} {" "}
                            <Link to={"/UserList/" + item.id+"/"+item.name}>{item.name}</Link>
                        </h4>
                    </div>
                ))
            }
        </div>
    )
}