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


    return (
        <nav className="nav">
            <h2 className="nav-brand">Foodie<span>Hub</span></h2>
            {/* Toggle the mobile menu icon and visibility state. */}
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "✘" : "☰"}</button>
            {/* Render navigation links and show the current cart item count. */}
            <div className={`nav-links ${menuOpen ? "show" : ""}`}>
                <NavLink to="/" onClick={closeMenu}>Home</NavLink>
                <NavLink to="/menu" onClick={closeMenu}>Menu</NavLink>
                <NavLink to="/cart" className={({ isActive }) => isActive ? "active cart-link" : "cart-link"} onClick={closeMenu}>🛒 Cart ({cartCount})</NavLink>
                <NavLink to="/orders" onClick={closeMenu}>Orders</NavLink>
                <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
            </div>
        </nav>
    )
}

export default Navbar;