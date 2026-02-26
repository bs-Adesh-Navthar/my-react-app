import { React, Suspense, use } from "react"
// This will call only once when page load
const url = "https://dummyjson.com/users"
const response = fetch(url).then((response) => response.json());

export function UseApiReact() {
    // This will call everytime when page rerendered
    // const url = "https://dummyjson.com/users"
    // const response = fetch(url).then((response) => response.json());
    // console.log(users); //Print Promise => can handle by 'use'

    return (
        <div>
            <h1>
                use Api in React 19
            </h1>
            <Suspense fallback={"Loading..."}>
                <User data={response} />
            </Suspense>
        </div >
    )
}

export default UseApiReact

const User = ({ data }) => {
    // console.log(users); //Print Promise 
    const usersData = use(data).users;
    console.log(usersData);
    return (
        <div>
            <h1>User List</h1>
            {usersData ? usersData.map((user)=>(
            <div key={user.id} className="d-flex gap-2 justify-content-center">
                <p>Name : {user.firstName} {user.maidenName} {user.lastName}</p>|
                <p>Age : {user.age}</p>|
                <p>Gender : {user.gender}</p>|
                <p>Email : {user.email}</p>|
                <p>Phone : {user.phone}</p>|
                <p>DOB : {user.birthDate}</p>
                <p>Profile Photo <br /> <img style={{ width:"100px", height: "auto" }} src={user.image} alt="" /></p>

            </div>
            )):null
        }

        </div>
    )
}