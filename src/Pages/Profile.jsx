import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Profile.css";

{/* show login and signup only when user is not logged in. */ }
{/* show user name and logout when user is logged in. */ }

function Profile() {
    const { user, login } = useContext(AuthContext);

    const navigate = useNavigate();

    const [activeSection, setActiveSection] = useState("Personal Information");

    const [isEditing, setIsEditing] = useState(false);

    const [saving, setSaving] = useState(false);
    const [profileMessage, setProfileMessage] = useState("");

    const [editName, setEditName] = useState(user?.name || "");
    const [editPhone, setEditPhone] = useState(user?.phone || "");

    async function handleSaveProfile() {
        try {
            const token = localStorage.getItem("token");
            console.log("token exist:", Boolean(token));


            setSaving(true);
            setProfileMessage("");

            const response = await fetch(`${import.meta.env.VITE_API_URL}/profile`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        token,
                        name: editName,
                        phone: editPhone,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Profile update failed");
            }

            localStorage.setItem("user", JSON.stringify(data.user));
            login(data.user)

            setIsEditing(false);
            setProfileMessage("Profile update successfully!");

        } catch (error) {
            setProfileMessage(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="profile-container">
            {!user && (
                <div className="profile-auth">
                    <h2>Welcome to YumOra!</h2>
                    <p>Please login or create an account to continue.</p>
                </div>
            )}
            <div className="profile-sidebar">
                <h2>My Account</h2>

                <div className="profile-menu">
                    <button className={activeSection === "Personal Information" ? "active" : ""} onClick={() => setActiveSection("Personal Information")}>Personal Information</button>
                    <button className={activeSection === "Manage Addresses" ? "active" : ""} onClick={() => setActiveSection("Manage Addresses")}>Manage Addresses</button>
                    <button className={activeSection === "Login & Security" ? "active" : ""} onClick={() => setActiveSection("Login & Security")}>Login & Security</button>
                    <button className={activeSection === "My Orders" ? "active" : ""} onClick={() => setActiveSection("My Orders")}>My Orders</button>
                    <button className={activeSection === "Wishlist" ? "active" : ""} onClick={() => setActiveSection("Wishlist")}>Wishlist</button>
                </div>
            </div>

            <div className="profile-content">
                <h2>My Profile</h2>

                {activeSection === "Personal Information" && (
                    <>
                        <h2>Personal Information</h2>

                        <div className="profile-info">
                            <p>
                                <strong>Name :</strong> {user?.name || "Not available"}
                            </p>

                            <p>
                                <strong>Email :</strong> {user?.email || "Not available"}
                            </p>

                            <p>
                                <strong>Phone :</strong> {user?.phone || "Not available"}
                            </p>
                        </div>

                        {!isEditing ? (
                            <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
                                Edit Profile
                            </button>
                        ) : (
                            <div className="edit-profile-form">
                                <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    placeholder="Enter your name"
                                />
                                <input
                                    type="tel"
                                    value={editPhone}
                                    onChange={(e) => setEditPhone(e.target.value)}
                                    placeholder="Enter your phone number"
                                />

                                <button onClick={() => setIsEditing(false)}>Cancel</button>
                                <button onClick={handleSaveProfile} disabled={saving}>{saving ? "Saving..." : "Save Changes"}</button>
                            </div>
                        )}

                        {profileMessage && (
                            <p className="profile-message">{profileMessage}</p>
                        )}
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
