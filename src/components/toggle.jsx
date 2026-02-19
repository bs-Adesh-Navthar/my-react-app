import { useState } from "react";
const ToggleName = () => {
    const [display, setDisplay] = useState(true)
    return <>
        <h1>USER NAME</h1>
        
        <button onClick={() => setDisplay(!display)}>
            {display ? ("Hide") : ("Show")} user
        </button>
        {display &&
            <h1>Adesh</h1>
        }
    </>
}

export default ToggleName