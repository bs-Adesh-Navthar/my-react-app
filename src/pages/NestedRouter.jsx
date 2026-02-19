import { Link, Outlet } from "react-router-dom";

export default function NestedRouter (){
    return (
        <div>
            <h1>Nested Router</h1>
            <Link className="link" to="/">Home</Link>

            <h5 style={{backgroundColor:"#f0ce71ff",padding:"1rem", borderRadius:"5px"}}>This page is out of Navbar.</h5>
            <Link className="link" to="firstChild"> Go to First Child</Link>
            <hr />
            <Outlet />
        </div>
    )
}