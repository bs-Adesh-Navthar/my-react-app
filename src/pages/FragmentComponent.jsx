import { Fragment } from "react"

const FragmentComponent = () => {
    return (
        <Fragment>
        {/* <> */}
            <Data />
        <Data />
        {/* </> */}
        </Fragment>
    )
}

export default FragmentComponent

function Data() {
    return (
        // <div>
        <Fragment>

            <h4>Hi</h4>
            <h4>Hi</h4>
            <h4>Hi</h4>
        </Fragment>

        // </div>
    )
}
