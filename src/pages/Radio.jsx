import { useState } from "react"

function Gender() {
    const [gender, setGender] = useState('male')
    const [city, setCity] = useState('pune')

    return (
        <div>
            <h1 className="m-4">Select Gender:</h1>
            <div className="container">
                <input type="radio" value="male" checked={gender == "male"} onChange={(event) => setGender(event.target.value)} name="gender" id="male" />{" "}
                <label htmlFor="male">Male</label><br />
                <input type="radio" value="female" onChange={(event) => setGender(event.target.value)} name="gender" id="female" />{" "}
                <label htmlFor="female">Female</label><br />
                <input type="radio" value="other" onChange={(event) => setGender(event.target.value)} name="gender" id="other" />{" "}
                <label htmlFor="other">Other</label><br />
                <h2>Selected gender:</h2>
                <h3 className="text-uppercase">{gender}</h3>
            </div>
            <hr />
            <div className="container">
                <h1 className="m-4">Select City:</h1>
                <div>
                    <select className="my-3" name="city" id="city" defaultValue={"pune"} onChange={(event) => setCity(event.target.value)}>
                        <option value="pune">Pune</option>
                        <option value="mumbai">Mumbai</option>
                        <option value="bengalore">Bengalore</option>
                        <option value="hyderabad">Hyderabad</option>
                        <option value="ahmedabad">Ahmedabad</option>
                        <option value="noida">Noida</option>
                        <option value="chennai">Chennai</option>
                    </select>
                    <h1>Selected City option:</h1>
                    <h2 className="text-uppercase">{city}</h2>
                </div>
            </div>
        </div>
    )
}

export default Gender