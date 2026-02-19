import { useContext } from "react"
import { subjectContext } from "../ContextApi"

const Subject = () =>{
    const subject = useContext(subjectContext)
    return(
        <div className="subject-component">
            <h4>Subject component</h4>
            <h3>Subject: {subject}</h3>
        </div>
    )
}

export default Subject