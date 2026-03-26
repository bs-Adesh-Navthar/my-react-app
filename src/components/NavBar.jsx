import { Nav, Navbar, Container, NavDropdown } from "react-bootstrap"
import { Outlet, NavLink } from "react-router-dom"

export default function NavBar() {
    return (
        <div>
            <Navbar expand="lg" className=" nav-style">
                <Nav>
                    <NavLink to="/UseEffect">
                        Nav Link
                    </NavLink>
                    <NavLink className="link" to="/Clock">
                        Nav Link
                    </NavLink>
                </Nav>
                <Container>
                    <Navbar.Brand href="/">Basic React 19 Project</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <NavDropdown title="Pages" id="basic-nav-dropdown" >
                                <NavDropdown.Item href="/StateEvent">State Event</NavDropdown.Item>
                                <NavDropdown.Item href="/SkillsCheckbox">Skills Checkbox</NavDropdown.Item>
                                <NavDropdown.Item href="/Radio">Radio Buttons</NavDropdown.Item>
                                <NavDropdown.Item href="/Loops">Loops</NavDropdown.Item>
                                <NavDropdown.Item href="/Clock">Clock</NavDropdown.Item>
                                <NavDropdown.Item href="/NestedLoop">Nested Loop</NavDropdown.Item>
                                <NavDropdown.Item href="/UseEffect">Use Effect</NavDropdown.Item>
                                <NavDropdown.Item href="/StyledComponents">Styled Components</NavDropdown.Item>
                                <NavDropdown.Item href="/BootstrapStyling">Bootstrap Styling</NavDropdown.Item>
                                <NavDropdown.Item href="/UseRefHook">useRef Hook</NavDropdown.Item>
                                <NavDropdown.Item href="/UncontrolledComponents">Uncontrolled Components</NavDropdown.Item>
                                <NavDropdown.Item href="/User">User</NavDropdown.Item>
                                <NavDropdown.Item href="/Parent">Parent</NavDropdown.Item>
                                <NavDropdown.Item href="/Login">Login</NavDropdown.Item>
                                <NavDropdown.Item href="/UseTransition">Use Transition Hook</NavDropdown.Item>
                                <NavDropdown.Item href="/DerivedState">Derived State</NavDropdown.Item>
                                <NavDropdown.Item href="/ObjectState">Object State</NavDropdown.Item>
                                <NavDropdown.Item href="/ArrayState">Array State</NavDropdown.Item>
                                <NavDropdown.Item href="/UseActionStateHook"> Use Action State</NavDropdown.Item>
                                <NavDropdown.Item href="/UseIdHook">Use Id Hook</NavDropdown.Item>
                                <NavDropdown.Item href="/FragmentComponent">Fragment</NavDropdown.Item>
                                <NavDropdown.Item href="/College">College</NavDropdown.Item>
                                <NavDropdown.Item href="/UseToggleHook">Use Toggle Hook</NavDropdown.Item>
                                <NavDropdown.Item href="/NestedRouter">Nested Router</NavDropdown.Item>
                                <NavDropdown.Item href="/UserList">User List</NavDropdown.Item>
                                <NavDropdown.Item href="/UserList/List">List</NavDropdown.Item>
                                <NavDropdown.Item href="/NavLinkPage">NavLink Page</NavDropdown.Item>
                                <NavDropdown.Item href="/Users">Users From API</NavDropdown.Item>
                                <NavDropdown.Item href="/UseReducerHook">useReducer Hook</NavDropdown.Item>
                                <NavDropdown.Item href="/LazyLoading">Lazy Loading</NavDropdown.Item>
                                <NavDropdown.Item href="/useApiReact">useApiReact</NavDropdown.Item>
                                <NavDropdown.Item href="/colorMixture">Color Mixture</NavDropdown.Item>
                            </NavDropdown>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Outlet />
        </div>
    )
}