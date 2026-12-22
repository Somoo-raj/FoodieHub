import { Eye, EyeOff } from "lucide-react";
import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import "./Login.css";

function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loginSuccess, setLoginSuccess] = useState(false);

    const [showPass, setShowPass] = useState(false);

    const { login } = useContext(AuthContext);

    const [toastMessage, setToastMessage] = useState("");

    // automatically hide toast message after 3 seconds.
    useEffect(() => {
        if (!toastMessage) return;

        const timer = setTimeout(() => {
            setToastMessage("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [toastMessage]);

    // initialize navigation for redirecting after login.
    const navigate = useNavigate();

    // handle login form submission.
    async function handleLogin(e) {
        // Prevent the browser form reloading the page.
        e.preventDefault();

        // send login details to the backend API.
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
                method: "POST",

                // tell the backend we are sending JSON data.
                headers: {
                    "Content-Type": "application/json"
                },

                // send email and password to the backend.
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            });

            // convert backend response into javaScript data.
            const data = await response.json();

            // check whether login was unsuccessful.
            if (!response.ok) {
                setToastMessage(data.message);
                return
            }

            // save the login token for future authenticated requests.
            localStorage.setItem("token", data.token);

            localStorage.setItem("user", JSON.stringify(data.user));

            login(data.user);
            setToastMessage("Login Successful!");

            setLoginSuccess(true);

            // clear login input fields.
            setFormData({
                email: "",
                password: ""
            });

            // redirect user after successful login.
            setTimeout(() => {
                navigate("/");
            }, 3000);

        } catch (error) {
            // handle server connection errors.
            console.log("Login error:", error);
            setToastMessage("Unable to connect to the server.")
        }
    };

    return (
        <div className="login-container">
            {toastMessage && (
                <div className="profile-toast">
                    {toastMessage}
                </div>
            )}

            <h2>Welcome back!</h2>

            {/* login form for existing users. */}
            <form className="login-form" onSubmit={handleLogin}>
                {/* Email input field. */}
                <input
                    type="text"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                />

                {/* Password input field */}
                <div className="password-input-wrapper">
                    <input
                        type={showPass ? "text" : "password"}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                        minLength={8}
                    />

                    <button
                        type="button"
                        className="pass-toggle"
                        onClick={() => setShowPass(!showPass)}>
                        {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>

                {/* Login form submit button. */}
                <button type="submit" disabled={loginSuccess || !!toastMessage}>{
                    loginSuccess ? "Logging..." : "Login"
                }</button>
            </form>
        </div>
    )
}

export default Login;