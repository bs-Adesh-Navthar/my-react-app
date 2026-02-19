import { useState } from "react";

function Login() {
    const [id, setId] = useState("");
    const [password, setPassword] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [message, setMeassage] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault();

        if (id === "admin" && password === "1234") {
            setIsLoggedIn(true);
        } else {
            if (id === "admin") {
                setMeassage("Invalid Password!!!")
            } else if (password === "1234") {
                setMeassage("Invalid Username!!!")
            } else {
                setMeassage("Invalid credentials. Try again!");
            }
        }
    };

    if (isLoggedIn) {
        return (
            <div style={{ textAlign: "center", marginTop: "50px" }}>
                <h1>🎉 Welcome, {id}!</h1>
                <p>You are now logged in.</p>
                <button onClick={() => setIsLoggedIn(false)}>Logout</button>
            </div>
        );
    }

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="id">ID: </label>
                    <input
                        type="text"
                        id="id"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        placeholder="ID"
                    />
                </div>
                <div style={{ marginTop: "10px" }}>
                    <label htmlFor="password">Password: </label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                    />
                </div>
                <button type="submit" style={{ marginTop: "15px" }}>
                    Login
                </button>
                <div>
                    {message && (
                        <p>{message}</p>
                    )}
                </div>
            </form>
        </div>
    );
}

export default Login;
