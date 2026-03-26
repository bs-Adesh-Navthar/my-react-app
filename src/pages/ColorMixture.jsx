import { useState } from "react"

function ColorMixture() {
    const colors = JSON.parse(localStorage.getItem("color"))

    const [r, setR] = useState(colors&& colors.r ? colors.r : 0)
    const [g, setG] = useState(colors&& colors.g ? colors.g : 0)
    const [b, setB] = useState(colors&& colors.b ? colors.b : 0)
    let info = ""

    const saved = () => {
        localStorage.setItem("color",JSON.stringify({r,g,b}))
        info = "Saved succesfully."
    }

    return (
        <>
            <h1>Color Mixture</h1>
            <div style={{ backgroundColor: 'rgb(' + r + ',' + b + ',' + g + ')', height: "200px", width: "200px" }}></div>

            <label htmlFor="">Red</label>
            <input type="range" min={0} max={255} name="" id="" defaultValue={setR} onChange={(event) => setR(event.target.value)} /><br />

            <label htmlFor="">Green</label>
            <input type="range" min={0} max={255} name="" id="" defaultValue={setG} onChange={(event) => setG(event.target.value)} /><br />

            <label htmlFor="">Blue</label>
            <input type="range" min={0} max={255} name="" id="" defaultValue={setB} onChange={(event) => setB(event.target.value)} /><br />
            {info && <p>{info}</p>}

            <button onClick={() => saved()}>Save Color</button>
        </>
    )
}
export default ColorMixture