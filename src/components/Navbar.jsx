import { UserRound } from "lucide-react";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { NavLink, useNavigate } from "react-router-dom"
import "./Navbar.css";

function Navbar() {
    // Track whether the mobile navigation menu is open.
    const [menuOpen, setMenuOpen] = useState(false);
    // Read cart items from shared context and calculate their total quantity.
    const { cart } = useContext(CartContext);

    // read logged-in user details from localStorage.
    const { user, logout } = useContext(AuthContext);

    const navigate = useNavigate();

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    // Close the mobile menu after a navigation link is selected.
    function closeMenu() {
        setMenuOpen(false);
    }

    // handle user logout.
    function handleLogout() {
        // remove login token from localStorage.
        localStorage.removeItem("token");
        // remove logged-in user details.
        localStorage.removeItem("user");
        logout();
        // redirect to login page after logout.
        navigate("/login");
    }

    return (
        <nav className="nav">
            <h2 className="nav-brand">Yum<span>Ora</span></h2>
            {/* Toggle the mobile menu icon and visibility state. */}
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "✘" : "☰"}</button>
            {/* Render navigation links and show the current cart item count. */}
            <div className={`nav-links ${menuOpen ? "show" : ""}`}>
                <NavLink to="/" onClick={closeMenu}>Home</NavLink>
                <NavLink to="/menu" onClick={closeMenu}>Menu</NavLink>
                <NavLink to="/orders" onClick={closeMenu}>Orders</NavLink>
                <NavLink to="/cart" className={({ isActive }) => isActive ? "active cart-link" : "cart-link"} onClick={closeMenu}>🛒 Cart ({cartCount})</NavLink>
                <NavLink to="/profile" onClick={closeMenu}>
                    <span
                        className="profile-avatar"
                        style={{
                            backgroundColor: [
                                "#041029",
                                "#043014",
                                "#1a072b",
                                "#2e1203",
                                "#220512"
                            ][(user?.name || "").trim().charCodeAt(0) % 5]
                        }}
                    >
                        {user?.name
                            ? user.name.charAt(0).toUpperCase()
                            : <UserRound size={21} />
                        }
                    </span>
                </NavLink>
                <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
            </div>
        </nav>
    )
}

export default Navbar;
