import Button from 'react-bootstrap/Button'
import UserComponent from "../components/UserComponent"

const User = () => {
    const displayname = (name) => {
        alert(name)
    }
    return (
        <div>
            <h1>Call parent function from child component</h1>
            <Button type="submit" onClick={() => displayname("Parent call")}>Show Name</Button>
            <UserComponent displayName={displayname} />
            <UserComponent displayName={displayname} name="AR"/>
        </div>
    )
}

export default User