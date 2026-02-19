import Button from 'react-bootstrap/Button'
import Child from "../components/Child"
import { useRef } from "react"

const Parent = () => {

    const inputRef = useRef(null)
    const updateinput = () => {
        inputRef.current.value = 100
        inputRef.current.focus()
    }
    return (
        <div>
            <h1>Forward Ref call</h1>
            <Child name="BS" ref={inputRef} />
            <Button type="submit" onClick={updateinput}>Update Input Filed</Button>
        </div>
    )
}

export default Parent