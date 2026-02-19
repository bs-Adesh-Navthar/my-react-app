import { useRef } from "react"
import Button from 'react-bootstrap/Button'

const UseRefHook = () => {
    const inputRef = useRef(null)
    const h1Ref = useRef(null)

    const focusInput = () => {
        inputRef.current.focus()
        // inputRef.current.style.color="red"
        // inputRef.current.value="Hello"
    }
    const toggleHandler = () => {
        if (inputRef.current.style.display != "none") {
            inputRef.current.style.display = "none"
        } else {
            inputRef.current.style.display = "inline"
        }
    }
    const handler = () => {
        if (h1Ref.current.style.backgroundColor == "red") {
            h1Ref.current.style.backgroundColor = "white"
            h1Ref.current.style.color = "black"
        } else {
            h1Ref.current.style.backgroundColor = "red"
            h1Ref.current.style.color = "white"
        }
    }

    return (
        <div>
            <h1>useRef Hook</h1>
            <input ref={inputRef} type="text" placeholder="Enter Name" className="px-2" />
            <Button variant="warning" onClick={() => toggleHandler()}>Toggle Input</Button>
            <Button variant="success" onClick={() => focusInput()}>Focus on Input</Button>
            <h1 ref={h1Ref} className="p-2 rounded">Hi, toggleHandler</h1>
            <Button variant="warning" onClick={() => handler()}>Change Background Color</Button>

        </div>
    )
}

export default UseRefHook