import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./FoodCard.css";

function FoodCard({ food }) {

    const [showViewCart, setShowViewCart] = useState(false);

    useEffect(() => {
        if (showViewCart) {
            const timer = setTimeout(() => {
                setShowViewCart(false);
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [showViewCart]);

    // Access the cart updater and the route navigation function.
    const { setCart } = useContext(CartContext);
    const navigate = useNavigate();

    // Add one unit of the selected food or increase its existing cart quantity.
    const handleAddToCart = () => {
        setCart((prevCart) => {
            const existingFood = prevCart.find((item) => String(item.id) === String(food.id));

            if (existingFood) {
                return prevCart.map((item) => String(item.id) === String(food.id) ? { ...item, quantity: item.quantity + 1 } : item);
            }

            return [...prevCart, { ...food, quantity: 1 }];
        });
    };

    return (
        // Navigate to the food details page when the card is clicked.
        <div className="food-card" onClick={() => navigate(`/food/${food.id}`)}>
            <img src={food.image} alt={food.name} />
            <h3>{food.name}</h3>
            <p>₹ {food.price}</p>

            {/* Prevent the button click from also triggering card navigation. */}
            {food.isAvailable === false ? (<p className="unavailable-text">Currently Unavailable</p>) :
                showViewCart ? (
                    <button onClick={(e) => {
                        e.stopPropagation();
                        navigate("/cart")
                    }}>View Cart 🛒</button>
                ) : (
                    <button onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(food);
                        setShowViewCart(true);
                    }}>
                        Add to Cart</button>
                )}
        </div>
    )
}

export default FoodCard;