import { useState } from "react"

const ArrayState = () => {
    const [data, setData] = useState([
        { name: "John", age: 24 },
        { name: "Sam", age: 50 },
        { name: "David", age: 36 },
        { name: "Chris", age: 35 },
        { name: "Mike", age: 15 }
    ])

    // const updateName = (event) => {
    //     // console.log(event)
    //     data[data.length - 1] = event
    //     // console.log(data)
    //     setData([...data])
    // }
    const updateAge= (event) => {
        data[data.length - 1].age = event
        setData([...data])
        
    }

    return (
        <div>
            <h1>Updating an Array in State</h1>
            {/* <input className="px-2" onChange={(event) => updateName(event.target.value)} type="text" placeholder="Enter Name" /> */}
            <input className="px-2" onChange={(event) => updateAge(event.target.value)} type="text" placeholder="Enter Age" />
            {data.map((item, index) => (
                <h4 key={index}>{item.name}, {item.age}</h4>
            ))}
        </div>
    )
}

export default ArrayState