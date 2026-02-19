import { Button } from "react-bootstrap"
import { Alert } from "react-bootstrap"
const BootstrapStyling = () => {
    return (
        <>
            
            <div>
                <h1 className="m-5">Bootstrap</h1>
                {/* buttons */}
                <h1>Buttons</h1>
                <Button className="m-3" variant="primary">Click</Button>
                <Button className="m-3" variant="secondary">Click</Button>
                <Button className="m-3" variant="success">Click</Button>
                <Button className="m-3" variant="danger">Click</Button>
                <Button className="m-3" variant="warning">Click</Button>
                <Button className="m-3" variant="info">Click</Button>

                {/* Alerts */}
                <h1>Alerts</h1>
                <Alert variant="primary">Hello, BT!</Alert>
                <Alert variant="secondary">Hello, BT!</Alert>
                <Alert variant="success">Hello, BT!</Alert>
                <Alert variant="danger">Hello, BT!</Alert>
                <Alert variant="info">Hello, BT!</Alert>
                <Alert variant="warning">Hello, BT!</Alert>
            </div>
        </>
    )
}

export default BootstrapStyling