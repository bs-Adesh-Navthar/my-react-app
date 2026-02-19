import { Button } from "react-bootstrap"

function UserComponent({ displayName, name="Child Call" }) {
    return (
        <Button onClick={() => displayName(name)} >Submit</Button>
    )
}

export default UserComponent