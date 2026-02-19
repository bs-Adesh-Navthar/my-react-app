import { Link, Outlet } from "react-router-dom";

export default function FirstChlid() {
    return (
        <div>
            <h1>First Child</h1>
            <Link className="link" to="">Go to Second Child</Link>
            <Link className="link" to="thirdChild">Go to Third Child</Link>
            <Link className="link" to="fourthChild">Go to Fourth Child</Link>
            <Link className="link" to="fifthChild">Go to Fifth Child</Link>
            <hr />
            <Outlet />
        </div>
    )
}