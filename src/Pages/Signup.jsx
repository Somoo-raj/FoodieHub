import { Eye, EyeOff } from "lucide-react";
import { useState, useEffect } from "react";

// navigation to redirect users after successful signup.
import { useNavigate } from "react-router-dom";

import "./Signup.css";

function Signup() {
    // store all signup form values.
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const [signupSuccess, setSignupSuccess] = useState(false);

    const [toastMessage, setToastMessage] = useState("");

    // automatically hide toast message after 3 seconds.
    useEffect(() => {
        if (!toastMessage) return;

        const timer = setTimeout(() => {
            setToastMessage("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [toastMessage]);

    const [showPass, setShowPass] = useState(false);

    const [showConfirmPass, setShowConfirmPass] = useState(false);

    // initialize navigation for redirecting after signup.
    const navigate = useNavigate();

    // handle signup form submission.
    async function handleSignup(e) {
        // prevent the browser form reloading the page.
        e.preventDefault();

        // check whether both passwords match.
        if (formData.password !== formData.confirmPassword) {
            setToastMessage("Password do not match!");
            return;
        }

        // send signup details to the backend API.
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/signup`, {
                method: "POST",

                // tell the backend that we are sending JSON data.
                headers: {
                    "Content-Type": "application/json"
                },

                // send name, email and password to the backend.
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    password: formData.password
                })
            });

            // convert the backend response into javaScript data.
            const data = await response.json();

            // show an error if signup was unsuccessful.
            if (!response.ok) {
                setToastMessage(data.message);
                return;
            }

            // clear all signup input fields.
            setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: ""
            });

            setToastMessage("Account created successfully!");

            setSignupSuccess(true);

            // redirect user to the login page.
            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (error) {
            // handle network or server connection errors.
            console.log("Signup error:", error);
            setToastMessage("Unable to connect to the server.");

        }

    }

    return (
        <div className="signup-container">
            {toastMessage && (
                <div className="profile-toast">
                    {toastMessage}
                </div>
            )}

            <h2>Create Your Account</h2>

            {/* call handleSignup when the form is submitted. */}
            <form className="signup-form" onSubmit={handleSignup}>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                />
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                />

                <input
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                />

                <div className="password-input-wrapper">
                    <input
                        type={showPass ? "text" : "password"}
                        placeholder="Create password"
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

                <div className="password-input-wrapper">
                    <input
                        type={showConfirmPass ? "text" : "password"}
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        required
                        minLength={8}
                    />

                    <button
                        type="button"
                        className="pass-toggle"
                        onClick={() => setShowConfirmPass(!showConfirmPass)}>
                        {showConfirmPass ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>
                <button type="submit" disabled={signupSuccess || !!toastMessage}>{signupSuccess ? "Signing..." : "Create Account"}</button>
            </form>
        </div>
    )
}

export default Signup;