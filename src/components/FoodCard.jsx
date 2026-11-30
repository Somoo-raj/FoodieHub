import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./FoodCard.css";

function FoodCard({ food }) {
    const { setCart } = useContext(CartContext);
    const navigate = useNavigate();

    const handleAddToCart = () => {
        setCart((prevCart) => {
            const existingFood = prevCart.find((item) => item.id === food.id);

            if (existingFood) {
                return prevCart.map((item) => item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item);
            }

            return [...prevCart, { ...food, quantity: 1 }];
        });
    };

    return (
        <div className="food-card" onClick={() => navigate(`/food/${food.id}`)}>
            <img src={food.image} alt={food.name} />
            <h3>{food.name}</h3>
            <p>₹ {food.price}</p>

            {food.isAvailable === false ? (<p className="unavailable-text">Currently Unavailable</p>) :
                (<button onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(food)
                }}>
                    Add to Cart</button>)}
        </div>
    )
}

export default FoodCard;