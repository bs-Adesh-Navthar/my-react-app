import { useState } from "react"

const ObjectState = () => {
    const [data, setData] = useState({
        name: "",
        age: Number,
        address: {
            city: "",
            country: ""
        }
    })
    const updateName = (event) => {
        //  console.log(event)
        data.name = event
        setData({...data})
    }
    
    const updateAge = (event) => {
        //  console.log(event)
        data.age = event
        setData({...data})
    }
    
    const updateCity = (event) => {
        //  console.log(event)
        data.address.city = event
        setData({...data})
    }
    
    const updateCountry = (event) => {
        //  console.log(event)
        data.address.country = event
        setData({...data})
    }

    return (
        <div>
            <h1>Updating an Object in State</h1>
            <input className="px-2" onChange={(event) => updateName(event.target.value)} type="text" placeholder="Enter Name" />
            <input className="px-2" onChange={(event) => updateAge(event.target.value)} type="text" placeholder="Enter Age" />
            <input className="px-2" onChange={(event) => updateCity(event.target.value)} type="text" placeholder="Enter City" />
            <input className="px-2" onChange={(event) => updateCountry(event.target.value)} type="text" placeholder="Enter Country" />
            <h4>Name: {data.name}</h4>
            <h4>Age: {data.age}</h4>
            <h4>City: {data.address.city}</h4>
            <h4>Country: {data.address.country}</h4>

        </div>
    )
}

export default ObjectState