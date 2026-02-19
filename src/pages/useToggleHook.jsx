import useCustomHook from "../hooks/CustomHook"
import { Button } from "react-bootstrap"

const UseToggleHook = () => {
    const [value, toggleValue] = useCustomHook(true)
    return (
        <div>
            <Button onClick={toggleValue} className="toggle-button">Toggle Heading</Button>
            <Button onClick={() => toggleValue(false)} className="toggle-button">Hide Heading</Button>
            <Button onClick={() => toggleValue(true)} className="toggle-button">Show Heading</Button>

            {value ? <h1>Toggle Heading</h1> : null}
        </div>
    )
}

export default UseToggleHook