import { useTransition } from "react"
// import { useState } from "react"
import { Button, Image } from "react-bootstrap"

function UseTransition() {

    // const [pending, setPeding] = useState(false)
    // const handleClick = async () => {
    //     setPeding(true)
    //     await new Promise((res) => setTimeout(res, 2000))
    //     console.log("Clicked")
    //     setPeding(false)
    // }
    const [pending, setTransition] = useTransition()

    const handleClick = () => {

        setTransition(async () => {
            // 5 seconds delay
            await new Promise(res => setTimeout(res, 2000))
            // alert("2 sec delay!")
        })
    }

    return (
        <div>
            <h1>Use of useTransition hook</h1>
            <Button disabled={pending} onClick={handleClick}>{pending?"Submitting...":"Submit"}</Button>
            <br />
            {pending &&
                <Image src="/images/Loading_icon.gif" ></Image>}
        </div>
    )
}

export default UseTransition