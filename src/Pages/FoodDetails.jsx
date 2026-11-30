import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import foodsData from "../data/foods";
import FoodCard from "../components/FoodCard";
import "./FoodDetails.css";

function FoodDetails() {
    const { id } = useParams();

    const { setCart, menuFoods } = useContext(CartContext);

    const navigate = useNavigate();

    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        setQuantity(1);
    }, [id]);

    const allFoods = [...foodsData, ...menuFoods];

    const selectedFood = allFoods.find((food) => food.id === Number(id));

    const similarFoods = allFoods.filter((food) => food.category === selectedFood.category && food.id !== selectedFood.id);

    const handleAddCart = () => {
        setCart((prevCart) => {
            const existingFood = prevCart.find((item) => item.id === selectedFood.id);

            if (existingFood) {
                return prevCart.map((item) => item.id === selectedFood.id ? { ...item, quantity: item.quantity + quantity } : item);
            }

            return [...prevCart, { ...selectedFood, quantity }];
        });
    }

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
                            <div className="quantity-selector">
                                <button onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}>-</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity((prev) => prev + 1)}>+</button>
                            </div>

                            <p className="total-price">
                                Total : ₹ {selectedFood.price * quantity}
                            </p>

                            <button onClick={handleAddCart} className="add-cart-btn">Add to Cart</button>
                        </>
                    )}

                    <button onClick={() => navigate("/menu")} className="back-menu-btn">Back to Menu</button>

                </div>
            </div>
            <div className="similar-foods">
                <h2>Similar Foods</h2>

                <div className="similar-foods-list">
                    {similarFoods.map((food) => (
                        <FoodCard key={food.id} food={food} />
                    ))}
                </div>
            </div>

        </>
    )
}

export default FoodDetails; 