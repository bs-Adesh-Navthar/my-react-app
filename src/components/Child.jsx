// Application of forwardRef in functional component in <v19
// import { forwardRef } from "react"
// Compulsory 2 parameters props and ref
// const Child = (props, ref) => {
//     return (
//         <div>
//                 <input ref={ref} type="text" />
//         </div>
//     )
// }

// export default forwardRef (Child)

// Application of forwardRef in functional component in >v19
const Child = (props) => {
    return (
        <div>
            <input ref={props.ref} type="text" />
        </div>
    )
}

export default Child