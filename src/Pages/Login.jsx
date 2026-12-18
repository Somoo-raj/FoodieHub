import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Login.css";

function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    // initialize navigation for redirecting after login.
    const navigate = useNavigate();

    // handle login form submission.
    async function handleLogin(e) {
        // Prevent the browser form reloading the page.
        e.preventDefault();

        // send login details to the backend API.
        try {
            const response = await fetch("https://yumora-qffa.onrender.com/login", {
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
                alert(data.message);
                return
            }

            // save the login token for future authenticated requests.
            localStorage.setItem("token", data.token);

            // save the logged-in user's details.
            console.log("Login user data:", data.user);

            localStorage.setItem("user", JSON.stringify(data.user));

            // show login success message.
            alert("Login successful!");

            // clear login input fields.
            setFormData({
                email: "",
                password: ""
            });

            // redirect user after successful login.
            navigate("/");

        } catch (error) {
            // handle server connection errors.
            console.log("Login error:", error);
            alert("Unable to connect to the server.")
        }
    };

    return (
        <div className="login-container">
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
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    minLength={8}
                />

                {/* Login form submit button. */}
                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Login;