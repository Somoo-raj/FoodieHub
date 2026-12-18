import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { NavLink } from "react-router-dom"
import "./Navbar.css";

function Navbar() {
    // Track whether the mobile navigation menu is open.
    const [menuOpen, setMenuOpen] = useState(false);
    // Read cart items from shared context and calculate their total quantity.
    const { cart } = useContext(CartContext);
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    // Close the mobile menu after a navigation link is selected.
    function closeMenu() {
        setMenuOpen(false);
    }

    // read logged-in user details from localStorage.
    const user = JSON.parse(localStorage.getItem("user"));

    // handle user logout.
    function handleLogout() {
        // remove login token from localStorage.
        localStorage.removeItem("token");
        // remove logged-in user details.
        localStorage.removeItem("user");
        // redirect to login page after logout.
        window.location.href = "/login";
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
                <NavLink to="/cart" className={({ isActive }) => isActive ? "active cart-link" : "cart-link"} onClick={closeMenu}>🛒 Cart ({cartCount})</NavLink>
                <NavLink to="/orders" onClick={closeMenu}>Orders</NavLink>
                {/* show login and signup only when user is not logged in. */}
                {!user && (
                    <>
                        <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
                        <NavLink to="/signup" onClick={closeMenu}>Sign Up</NavLink>
                    </>
                )}

                {/* show user name and logout when user is logged in. */}
                {user && (
                    <div className="user-menu">
                        <span>Welcome, {user.name}</span>
                        <button onClick={handleLogout}>Logout</button>
                    </div>
                )}

                <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
            </div>
        </nav>
    )
}

export default Navbar;