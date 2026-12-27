import { UserRound, MapPin, ShieldCheck, Package, Heart, ShoppingBag, MapPinned } from "lucide-react";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Profile.css";

function Profile() {
    const { user, login } = useContext(AuthContext);
    const { orders, setOrders, menuFoods } = useContext(CartContext);

    const navigate = useNavigate();
    const location = useLocation();

    const [activeSection, setActiveSection] = useState("Personal Information");

    useEffect(() => {
        if (location.state?.activeSection) {
            setActiveSection(location.state.activeSection);
        }
    }, [location.state]);

    const [toastMessage, setToastMessage] = useState("");

    const [isEditing, setIsEditing] = useState(false);

    const [ShowAddressForm, setShowAddressForm] = useState(false);

    const [address, setAddress] = useState({
        fullName: "",
        phone: "",
        street: "",
        area: "",
        city: "",
        state: "",
        pincode: "",
    });

    const [saveAddresses, setSaveAddresses] = useState([]);

    useEffect(() => {
        async function fetchAddresses() {
            const token = localStorage.getItem("token");

            if (!token) return;

            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/addresses`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setSaveAddresses(
                        Array.isArray(data.addresses) ? data.addresses : []
                    );
                }
            } catch (error) {
                console.log("Fetch Addresses Error:", error);

            }
        }

        if (user) {
            fetchAddresses();
        }
    }, [user]);

    // fetch logged-in user's orders from MongoDB.
    useEffect(() => {
        async function fetchOrders() {
            const token = localStorage.getItem("token");

            if (!token) return;

            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/orders`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch orders");
                }

                // store database orders in shared CartContext.
                // this setter will be added in the next step.
                setOrders(
                    Array.isArray(data.orders) ? data.orders : []
                );

            } catch (error) {
                console.log("Fetch Orders Error:", error);
            }
        }

        if (user) {
            fetchOrders();
        }
    }, [user]);

    // automatically hide toast message after 3 seconds.
    useEffect(() => {
        if (!toastMessage) return;

        const timer = setTimeout(() => {
            setToastMessage("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [toastMessage]);

    const [editIndex, setEditIndex] = useState(null);

    const [defaultAddress, setDefaultAddress] = useState(null);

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

    async function handleSaveAddress() {

        // check only required address fields and ingnore extra properties like _id, isDefault.
        const requiredFields = [
            "fullName",
            "phone",
            "street",
            "area",
            "city",
            "state",
            "pincode",
        ]
        if (requiredFields.some(field => !String(address[field] ?? "").trim())) {
            setToastMessage("Please fill all address fields");
            return;
        }

        const token = localStorage.getItem("token");

        let updatedAddresses;

        if (editIndex !== null) {
            updatedAddresses = [...saveAddresses];
            updatedAddresses[editIndex] = {
                ...address,
                isDefault: saveAddresses[editIndex].isDefault || false,
            };
        } else {
            updatedAddresses = [
                ...saveAddresses,
                { ...address, isDefault: false },
            ];
        }

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/addresses`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        addresses: updatedAddresses,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setToastMessage(data.message || "Failed to save address");
                return;
            }

            setSaveAddresses(data.addresses);

            setAddress({
                fullName: "",
                phone: "",
                street: "",
                area: "",
                city: "",
                state: "",
                pincode: "",
            });

            setEditIndex(null);
            setShowAddressForm(false);

            setToastMessage("Address saved successfully!");
        } catch (error) {
            console.log("Save Address Error:", error);
            setToastMessage("Something went wrong");
        }
    }
    function handleEditAddress(item, index) {
        setAddress({ ...item });
        setEditIndex(index);
        setShowAddressForm(true);
    }

    function handleSectionChange(section) {
        setActiveSection(section);

        if (window.innerWidth <= 600) {
            setTimeout(() => {
                document.querySelector(".profile-content")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }, 100);
        }
    }

    return (
        <div className="profile-container">
            {toastMessage && (
                <div className="profile-toast">
                    {toastMessage}
                </div>
            )}

            {!user && (
                <div className="profile-auth">
                    <h2>Welcome to YumOra!</h2>
                    <p>Please login or create an account to continue.</p>
                    <button onClick={() => navigate("/login")}>Login</button>
                    <button onClick={() => navigate("/signup")}>Sign Up</button>
                </div>
            )}

            {user && (
                <>
                    <div className="profile-sidebar">
                        <h2>My Account</h2>

                        <div className="profile-menu">
                            <button className={activeSection === "Personal Information" ? "active" : ""} onClick={() => handleSectionChange("Personal Information")}><UserRound size={19} />Personal Information</button>
                            <button className={activeSection === "Manage Addresses" ? "active" : ""} onClick={() => handleSectionChange("Manage Addresses")}><MapPin size={19} />Manage Addresses</button>
                            <button className={activeSection === "Login & Security" ? "active" : ""} onClick={() => handleSectionChange("Login & Security")}><ShieldCheck size={19} />Login & Security</button>
                            <button className={activeSection === "My Orders" ? "active" : ""} onClick={() => handleSectionChange("My Orders")}><Package size={19} />My Orders</button>
                            <button className={activeSection === "Wishlist" ? "active" : ""} onClick={() => handleSectionChange("Wishlist")}><Heart size={19} />Wishlist</button>
                        </div>
                    </div>

                    <div className="profile-main">
                        <div className="profile-header">
                            <div className="profile-avatar-large">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>

                            <div className="profile-welcome">
                                <h2>Welcome back</h2>
                                <h2> {user?.name} !</h2>
                                <p>Manage your account and enjoy your YumOra experience.</p>
                            </div>
                        </div>

                        <div className="profile-stats">
                            <div className="stat-card">
                                <h3>My Orders</h3>
                                <p>{orders.length}</p>
                            </div>
                            <div className="stat-card">
                                <h3>Saved Addresses</h3>
                                <p>{saveAddresses.length}</p>
                            </div>
                            <div className="stat-card">
                                <h3>Wishlist</h3>
                                <p>0</p>
                            </div>
                        </div>

                        <div className="profile-content">

                            {activeSection === "Personal Information" && (
                                <>
                                    <h2><UserRound size={19} />Personal Information</h2>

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
                                <>
                                    <h2><MapPin size={19} />Manage Addresses</h2>

                                    <button className="add-adress-btn" onClick={() => setShowAddressForm(true)}>+ Add New Address</button>

                                    {ShowAddressForm && (
                                        <div className="address-form">
                                            <input
                                                type="text"
                                                placeholder="Full Name"
                                                value={address.fullName}
                                                onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                                            />
                                            <input
                                                type="tel"
                                                placeholder="Phone Number"
                                                value={address.phone}
                                                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                placeholder="House / Flat / Street"
                                                value={address.street}
                                                onChange={(e) => setAddress({ ...address, street: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Area / Locality"
                                                value={address.area}
                                                onChange={(e) => setAddress({ ...address, area: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                placeholder="City"
                                                value={address.city}
                                                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                placeholder="State"
                                                value={address.state}
                                                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Pincode"
                                                value={address.pincode}
                                                onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                                            />

                                            <button onClick={handleSaveAddress}>Save Address</button>
                                            <button onClick={() => setShowAddressForm(false)}>Cancel</button>
                                        </div>
                                    )}

                                    {saveAddresses.map((item, index) => (
                                        <div className="saved-address-card" key={index}>
                                            <h3>{item.fullName}</h3>
                                            <p>{item.phone}</p>
                                            <p>{item.street}, {item.area}</p>
                                            <p>{item.city}, {item.state} - {item.pincode}</p>
                                            <button className="edit-address-btn" onClick={() => handleEditAddress(item, index)}>Edit Address</button>
                                            <button className="default-address-btn"
                                                onClick={async () => {
                                                    const updatedAddresses = saveAddresses.map((item, i) => ({
                                                        ...item,
                                                        isDefault: i === index,
                                                    }));

                                                    const token = localStorage.getItem("token");

                                                    try {
                                                        const response = await fetch(
                                                            `${import.meta.env.VITE_API_URL}/addresses`,
                                                            {
                                                                method: "PUT",
                                                                headers: {
                                                                    "Content-Type": "application/json",
                                                                    Authorization: `Bearer ${token}`,
                                                                },
                                                                body: JSON.stringify({
                                                                    addresses: updatedAddresses,
                                                                }),
                                                            }
                                                        );

                                                        const data = await response.json();

                                                        if (response.ok) {
                                                            setSaveAddresses(data.addresses);
                                                        } else {
                                                            setToastMessage(data.message || "Failed to update default address");
                                                        }
                                                    } catch (error) {
                                                        console.log(error);
                                                        setToastMessage("Something went wrong");
                                                    }
                                                }}
                                            >{saveAddresses[index].isDefault ? "Default Address ✓" : "Set as Default"}
                                            </button>
                                            <button className="delete-address-btn" onClick={async () => {
                                                const updatedAddresses = saveAddresses.filter(
                                                    (_, i) => i !== index
                                                );

                                                const token = localStorage.getItem("token");

                                                try {
                                                    const response = await fetch(
                                                        `${import.meta.env.VITE_API_URL}/addresses`,
                                                        {
                                                            method: "PUT",
                                                            headers: {
                                                                "Content-Type": "application/json",
                                                                Authorization: `Bearer ${token}`,
                                                            },
                                                            body: JSON.stringify({
                                                                addresses: updatedAddresses,
                                                            }),
                                                        }
                                                    );

                                                    const data = await response.json();

                                                    if (response.ok) {
                                                        setSaveAddresses(data.addresses);
                                                    } else {
                                                        setToastMessage(data.message || "Failed to delete address");
                                                    }
                                                } catch (error) {
                                                    console.log(error);
                                                    setToastMessage("Something went wrong");
                                                }
                                            }}>Delete</button>
                                        </div>
                                    ))}
                                </>
                            )}

                            {activeSection === "Login & Security" && (
                                <h2><ShieldCheck size={19} />Login & Security</h2>
                            )}

                            {/* my orders section */}
                            {activeSection === "My Orders" && (
                                <div className="my-orders">
                                    <h2><Package size={19} />My Orders</h2>

                                    {orders.length === 0 ? (
                                        <div className="empty-orders">
                                            <h3>No Orders Yet !</h3>
                                            <p>Your delicious food orders will appear here.</p>
                                        </div>
                                    ) : (
                                        <div className="orders-list">
                                            {orders.map((order) => (
                                                <div className="order-card" key={order.id}>
                                                    <h3>Order #{order.id}</h3>
                                                    <p>Date : {order.date}</p>
                                                    <p>Total : ₹ {order.total}</p>
                                                    <p>Status : {order.status}</p>
                                                    <div className="my-order-items">
                                                        {order.items.map((item, index) => (
                                                            <div className="my-order-item"
                                                                key={`${item.id}-${index}`}
                                                                onClick={() => navigate(`/order-item/${order.id}/${index}`, { state: { fromProfile: true } })}>
                                                                <img src={item.image} alt={item.name} />

                                                                <div>
                                                                    <h4>{item.name}</h4>
                                                                    <p>Quantity : {item.quantity}</p>
                                                                    {/* for availability */}
                                                                    {menuFoods.find((food) => String(food.id) === String(item.id))
                                                                        ?.isAvailable === false && (
                                                                            <p className="item-unavailable">Unavailable</p>
                                                                        )}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeSection === "Wishlist" && (
                                <h2><Heart size={19} />Wishlist</h2>
                            )}

                        </div>

                        <button className="log-out-btn" onClick={() => {
                            localStorage.removeItem("token");
                            localStorage.removeItem("user");
                            login(null);
                            navigate("/profile");
                        }}>Logout</button>
                    </div>
                </>
            )
            }
        </div >
    )
}

export default Profile;
