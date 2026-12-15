import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
    // Access the shared cart and its updater.
    const { cart, setCart, menuFoods } = useContext(CartContext);
    const navigate = useNavigate();

    // Remove a cart item by its position in the array.
    const handleRemove = (index) => {
        setCart((prevCart) => prevCart.filter((_, i) => i !== index));
    };

    // Increase or decrease item quantity and remove items that reach zero.
    const handleQuantityChange = (id, change) => {
        setCart((prevCart) => prevCart.map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item).filter((item) => item.quantity > 0));
    };

    // Calculate the total price of every item in the cart.
    const totalPrice = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    return (
        <div className="cart-page">
            {/* Show an empty-cart message or the cart heading. */}
            {cart.length === 0 ? (
                <div className="empty-cart-navigation">
                    <h2>Your Cart is Hungry! 🍔</h2>
                    <button onClick={() => navigate("/menu")}>Explore Menu</button>
                </div>
            ) : (<h2>Your Cart</h2>)}

            {/* Render each cart item with quantity controls and removal action. */}
            <div className="cart-items">
                {cart.map((food, index) => {
    const currentFood = menuFoods.find(
        (item) => String(item.id) === String(food.id)
    );

    const isUnavailable = currentFood?.isAvailable === false;

    return (
        <div key={food.id} className="cart-item">
            <img src={food.image} alt={food.name} />
            <h3>{food.name}</h3>
            <p>₹ {food.price}</p>

            {isUnavailable ? (
                <p className="cart-unavailable">
                    Currently Unavailable
                </p>
            ) : (
                <div className="quantity-controls">
                    <button onClick={() => handleQuantityChange(food.id, -1)}>
                        -
                    </button>

                    <span>{food.quantity}</span>

                    <button onClick={() => handleQuantityChange(food.id, 1)}>
                        +
                    </button>
                </div>
            )}

            <button
                className="remove-btn"
                onClick={() => handleRemove(index)}
            >
                Remove
            </button>
        </div>
    );
})}
            {/* Show the total and checkout action only when the cart has items. */}
            {cart.length > 0 && (
                <div className="cart-total">
                    <h2>Total: ₹ {totalPrice}</h2>
                    <button className="checkout-btn" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
                </div>
            )}

        </div>
    )
}

export default Cart;
