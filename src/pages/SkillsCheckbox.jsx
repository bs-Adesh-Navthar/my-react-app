import { useState } from "react"

function SkillsCheckbox() {
    const [skills, setSkills] = useState([])
    const handleSkills = (event) => {
        if (event.target.checked) {
            setSkills([...skills, event.target.value])
        }else{
            
            setSkills([skills.filter((item)=>item!=event.target.value)])
        }
    }
    return (
        <>
            <div>
                <h1 className="m-5">Select your skills:</h1>
                <input onChange={handleSkills} value="python" type="checkbox" id="python" />{" "}
                <label htmlFor="python">Python</label>
                <br />

                <input onChange={handleSkills} value="php" type="checkbox" id="php" />{" "}
                <label htmlFor="php">PHP</label>
                <br />

                <input onChange={handleSkills} value="java" type="checkbox" id="java" />{" "}
                <label htmlFor="java">Java</label>
                <br />

                <input onChange={handleSkills} value="react" type="checkbox" id="react" />{" "}
                <label htmlFor="react">React</label>
            </div>
            <h1>{skills.toString()}</h1>
        </>
    )
}
export default SkillsCheckbox