import { useState } from "react"
import { Button } from "react-bootstrap"
import ClassComponent from "../components/ClassComponent"
// eslint-disable-next-line no-unused-vars
import { subjectContext } from "../ContextApi"

const College = () => {
    const [subject, setSubject] = useState("")
    return (
        <div className="college-component mt-5">
            <subjectContext.Provider value={subject}>
                <h1>College Component</h1>
                <h3>Context Api data parssing</h3>
                <select value={subject} id="subject" onChange={(event) => setSubject(event.target.value)} className="m-4">
                    <option value="">Select Subject</option>
                    <option value="M1">M1</option>
                    <option value="Phy">Phy</option>
                    <option value="OOPS">OOPS</option>
                    <option value="PPL">PPL</option>
                </select>
                <Button onClick={()=>setSubject("")}>Clear Selection</Button>
                <ClassComponent />
            </subjectContext.Provider>
        </div>
    )
}

export default College