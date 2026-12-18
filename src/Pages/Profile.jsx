import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Profile.css";

function Profile() {
    const { user } = useContext(AuthContext);

    const [activeSection, setActiveSection] = useState("Personal Information");

    return (
        <div className="profile-container">
            <div className="profile-sidebar">
                <h2>My Account</h2>

                <div className="profile-menu">
                    <button onClick={() => setActiveSection("Personal Information")}>Personal Information</button>
                    <button onClick={() => setActiveSection("Manage Addresses")}>Manage Addresses</button>
                    <button onClick={() => setActiveSection("Login & Security")}>Login & Security</button>
                    <button onClick={() => setActiveSection("My Orders")}>My Orders</button>
                    <button onClick={() => setActiveSection("Wishlist")}>Wishlist</button>
                </div>
            </div>

            <div className="profile-content">
                <h2>My Profile</h2>

                {activeSection === "Personal Information" && (
                    <>
                        <h2>Personal Information</h2>

                        <div className="profile-info">
                            <p>
                                <strong>Name:</strong> {user?.name || "Not available"}
                            </p>

                            <p>
                                <strong>Email:</strong> {user?.email || "Not available"}
                            </p>

                            <p>
                                <strong>Phone:</strong> {user?.phone || "Not available"}
                            </p>
                        </div>

                        <button className="edit-profile-btn">
                            Edit Profile
                        </button>
                    </>
                )}

                {activeSection === "Manage Addresses" && (
                    <h2>Manage Addresses</h2>
                )}

                {activeSection === "Login & Security" && (
                    <h2>Login & Security</h2>
                )}

                {activeSection === "My Orders" && (
                    <h2>My Orders</h2>
                )}

                {activeSection === "Wishlist" && (
                    <h2>Wishlist</h2>
                )}

            </div>
        </div>
    )
}

export default Profile;
