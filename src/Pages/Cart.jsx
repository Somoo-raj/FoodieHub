import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
    // Access cart, menu foods and their updater.
    const { cart, setCart, menuFoods } = useContext(CartContext);
    const navigate = useNavigate();

    // Remove a cart item by its position in the array.
    const handleRemove = (index) => {
        setCart((prevCart) =>
            prevCart.filter((_, i) => i !== index)
        );
    };

    // Increase or decrease item quantity.
    const handleQuantityChange = (id, change) => {
        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    String(item.id) === String(id)
                        ? { ...item, quantity: item.quantity + change }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Calculate total cart price.
    const totalPrice = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    return (
        <div className="cart-page">

            {/* Empty Cart or Cart Heading */}
            {cart.length === 0 ? (
                <div className="empty-cart-navigation">
                    <h2>Your Cart is Hungry! 🍔</h2>
                    <button onClick={() => navigate("/menu")}>
                        Explore Menu
                    </button>
                </div>
            ) : (
                <h2>Your Cart</h2>
            )}

            {/* Cart Items */}
            <div className="cart-items">
                {cart.map((food, index) => {

                    // Find the latest food data from Menu Management.
                    const currentFood = menuFoods.find(
                        (item) => String(item.id) === String(food.id));

                    // Check current availability.
                    const isUnavailable = currentFood?.isAvailable === false;

                    return (
                        <div key={food.id} className="cart-item"
                            onClick={() => navigate(`/order-item/${food.id}/${index}`, { state: { fromCart: true } })} style={{ cursor: "pointer" }}>
                            <img
                                src={food.image}
                                alt={food.name}
                            />

                            <div className="cart-item-details">
                                <h3>{food.name}</h3>
                                <div className="cart-item-meta">
                                    <p>₹ {food.price * food.quantity}</p>

                                    {/* Availability or Quantity Controls */}
                                    {isUnavailable ? (
                                        <p className="cart-unavailable">Currently Unavailable</p>
                                    ) : (
                                        <div className="quantity-controls">
                                            <button onClick={(e) => {
                                                e.stopPropagation();
                                                handleQuantityChange(food.id, -1);
                                            }}>-</button>

                                            <span>{food.quantity}</span>

                                            <button onClick={(e) => {
                                                e.stopPropagation();
                                                handleQuantityChange(food.id, 1);
                                            }}>+</button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Remove Button */}
                            <button className="remove-btn" onClick={(e) => {
                                e.stopPropagation();
                                handleRemove(index);
                            }}>Remove</button>
                        </div>
                    );
                })}
            </div>

            {/* Cart Total and Checkout */}
            {cart.length > 0 && (
                <div className="cart-total">

                    <h2>Total: ₹ {totalPrice}</h2>

                    <button className="checkout-btn" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
                </div>
            )}
        </div>
    );
}

export default Cart;
