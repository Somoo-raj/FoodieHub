import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import FoodCard from "../components/FoodCard";
import "./FoodDetails.css";

function FoodDetails() {
    // Read the selected food ID from the route.
    const { id } = useParams();

    // Access the cart updater and administrator-created menu items.
    const { setCart, menuFoods } = useContext(CartContext);

    const navigate = useNavigate();

    // Track the quantity selected by the customer.
    const [quantity, setQuantity] = useState(1);

    // For hide cart and increment or decrement buttons 
    const [isAdded, setIsAdded] = useState(false);

    // Reset quantity when a different food route is opened.
    useEffect(() => {
        setQuantity(1);
    }, [id]);

    // Combine built-in foods with custom menu foods.
    const allFoods = [...menuFoods];

    // Find the food that matches the route parameter.
    const selectedFood = allFoods.find((food) => String(food.id) === String(id));

    if (!selectedFood) {
        return <h2>Food not found!</h2>;
    }

    // Find other foods in the same category for recommendations.
    const similarFoods = allFoods.filter((food) => food.category === selectedFood.category && String(food.id) !== String(selectedFood.id));

    // Add the selected quantity to the cart or increase an existing item.
    const handleAddCart = () => {
        setCart((prevCart) => {
            const existingFood = prevCart.find((item) => String(item.id) === String(selectedFood.id));

            if (existingFood) {
                return prevCart.map((item) => String(item.id) === String(selectedFood.id) ? { ...item, quantity: item.quantity + quantity } : item);
            }

            return [...prevCart, { ...selectedFood, quantity }];
        });

        setIsAdded(true);
    };

    return (
        <>
            <div className="food-details">
                <h1>Food Details</h1>

                <div className="food-details-image">
                    <img src={selectedFood.image} alt={selectedFood.name} />
                </div>

                <div className="food-details-info">
                    <h2>{selectedFood.name}</h2>
                    <p className="food-price">₹ {selectedFood.price}</p>
                    <p>{selectedFood.description}</p>

                    {selectedFood.isAvailable === false ? (
                        <p className="unavailable-text">Currently Unavailable</p>
                    ) : (
                        <>
                            {/* Allow quantity selection and show the calculated total. */}
                            {!isAdded && (
                                <div className="quantity-selector">
                                    <button onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}>-</button>
                                    <span>{quantity}</span>
                                    <button onClick={() => setQuantity((prev) => prev + 1)}>+</button>
                                </div>
                            )}

                            <p className="total-price">
                                Total : ₹ {selectedFood.price * quantity}
                            </p>

                            {!isAdded ? (
                                <button onClick={handleAddCart} className="add-cart-btn">Add to Cart</button>
                            ) : (
                                <button onClick={() => navigate("/cart")} className="view-cart-btn">View Cart 🛒</button>
                            )}
                        </>
                    )}

                    <button onClick={() => navigate("/menu")} className="back-menu-btn">Back to Menu</button>

                </div>
            </div>
            {/* Display foods from the same category as recommendations. */}
            <div className="similar-foods">
                <h2>Similar Foods</h2>

                {similarFoods.length > 0 ? (
                    <div className="similar-foods-list">
                        {similarFoods.map((food) => (
                            <FoodCard key={food.id} food={food} />
                        ))}
                    </div>
                ) : (
                    <p>No similar food available</p>
                )}
            </div>

        </>
    )
}

export default FoodDetails; 