import { Routes, Route, Navigate } from "react-router-dom"
import "./CSS/style.css"
import Navbar from "./components/NavBar"
import Home from "./pages/Home"
import NavLinkPage from "./pages/NavLinkPage"
import StateEvent from "./pages/StateEvent"
import SkillsCheckbox from "./pages/SkillsCheckbox"
import Gender from "./pages/Radio"
import Loops from "./pages/Loops"
import Clock from "./pages/Clock"
import NestedLoop from "./pages/NestedLoop"
import UseEffect from "./pages/UseEffect"
import StyledComponents from "./pages/StyledComponents"
import BootstrapStyling from "./pages/BootstrapStyling"
import UseRefHook from "./pages/UseRefHook"
import UncontrolledComponents from "./pages/UncontrolledComponents"
import User from "./pages/User"
import Parent from "./pages/Parent"
import Login from "./pages/Login"
import UseTransition from "./pages/UseTransition"
import DerivedState from "./pages/DerivedState"
import ObjectState from "./pages/ObjectState"
import ArrayState from "./pages/ArrayState"
import UseActionStateHook from "./pages/useActionState"
import UseIdHook from "./pages/UseIdHook"
import FragmentComponent from "./pages/FragmentComponent"
import College from "./pages/College"
import UseToggleHook from "./pages/useToggleHook"
import NestedRouter from "./pages/NestedRouter"
import FirstChlid from "./components/FirstChlid"
import SecondChlid from "./components/SecondChild"
import ThirdChlid from "./components/ThirdChild"
import FourthChild from "./components/FourthChild"
import FifthChlid from "./components/FifthChild"
import UserList from "./pages/UserList"
import UserDetails from "./pages/UserDetails"
import Users from "./pages/Users"
import UseReducerHook from "./pages/useReducer"
import LazyLoading from "./pages/LazyLoader"
import UseApiReact from "./pages/UseApiReact"
import ColorMixture from "./pages/ColorMixture"

const App = () => {
	return (
		<div className="px-5 py-3 text-center">
			{/* Navigation */}
			{/* <Navbar /> */}
			{/* <Navbar expand="lg" className=" nav-style">
				<Container>
					<Navbar.Brand href="/">Basic React Project</Navbar.Brand>
					<Navbar.Toggle aria-controls="basic-navbar-nav" />
					<Navbar.Collapse id="basic-navbar-nav">
						<Nav className="me-auto">
							<Nav.Link href="/">Home</Nav.Link>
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
							</NavDropdown>
						</Nav>
					</Navbar.Collapse>
				</Container>
			</Navbar> */}

			{/* Routes */}
			<Routes>
				<Route element={<Navbar />}>
					<Route path="/" element={<Home />} />
					<Route path="/NavLinkPage" element={<NavLinkPage />} />
					<Route path="/StateEvent" element={<StateEvent />} />
					<Route path="/SkillsCheckbox" element={<SkillsCheckbox />} />
					<Route path="/Radio" element={<Gender />} />
					<Route path="/Loops" element={<Loops />} />
					<Route path="/Clock" element={<Clock />} />
					<Route path="/NestedLoop" element={<NestedLoop />} />
					<Route path="/UseEffect" element={<UseEffect />} />
					<Route path="/StyledComponents" element={<StyledComponents />} />
					<Route path="/BootstrapStyling" element={<BootstrapStyling />} />
					<Route path="/UseRefHook" element={<UseRefHook />} />
					<Route path="/UncontrolledComponents" element={<UncontrolledComponents />} />
					<Route path="/User" element={<User />} />
					<Route path="/Parent" element={<Parent />} />
					<Route path="/Login" element={<Login />} />
					<Route path="/UseTransition" element={<UseTransition />} />
					<Route path="/DerivedState" element={<DerivedState />} />
					<Route path="/ObjectState" element={<ObjectState />} />
					<Route path="/ArrayState" element={<ArrayState />} />
					<Route path="/UseActionStateHook" element={<UseActionStateHook />} />
					<Route path="/UseIdHook" element={<UseIdHook />} />
					<Route path="/FragmentComponent" element={<FragmentComponent />} />
					<Route path="/College" element={<College />} />
					<Route path="/UseToggleHook" element={<UseToggleHook />} />
					<Route path="/NestedRouter" element={<NestedRouter />} >
						<Route path="firstChild" element={<FirstChlid />} >
							<Route index element={<SecondChlid />} />
							<Route path="thirdChild" element={<ThirdChlid />} />
							<Route path="fourthChild" element={<FourthChild />} />
							<Route path="fifthChild" element={<FifthChlid />} />
						</Route>
					</Route>
					<Route path="/UserList" element={<UserList />} />
					<Route path="/UserList/:id/:name?" element={<UserDetails />} />
					<Route path="/Users" element={<Users />} />
					<Route path="/UseReducerHook" element={<UseReducerHook />} />
					<Route path="/LazyLoading" element={<LazyLoading />} />
					<Route path="/useApiReact" element={<UseApiReact />} />
					<Route path="/colorMixture" element={<ColorMixture />} />
				</Route>

				{/* Automatically navigate to Home page */}
				{/* <Route path="*" element={<Navigate to="/" />} /> */}

				{/* Error 404 Page */}
				{/* <Route path="*" element={<h1 className="fw-bold m-5">Page Not Found</h1>} /> */}
			</Routes>
		</div >
	)
}

export default App
