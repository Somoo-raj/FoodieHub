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
                {activeSection === "Personal Information" && (
                    <>
                        <h2>My Profile</h2>
                        <h2>Personal Information</h2>
                        <p><strong>Name</strong>{user?.name || "Not available"}</p>
                        <p><strong>Email</strong>{user?.email || "Not available"}</p>
                        <p><strong>Phone</strong>{user?.phone || "Not available"}</p>
                    </>
                )}
            </div>
        </div>
    )
}

export default Profile;