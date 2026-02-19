import { useEffect, useState } from "react"
import { ClockProps } from "../pages/Clock"

const ClockComponent: React.FC<ClockProps> = ({ color }) => {

    const [time, setTime] = useState("")
    useEffect(() => {
        setInterval(() => {
            setTime(new Date().toLocaleTimeString())
        }, 50)
    }, [])
    return (
        <div className="container d-flex flex-column align-items-center">
            <h2 className="p-3 rounded text-white" style={{ backgroundColor: color, width: "200px" }}>{time}</h2>
        </div>
    )
}

export default ClockComponent