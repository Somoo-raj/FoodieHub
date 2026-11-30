import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import foodsData from "../data/foods";
import "./FoodDetails.css";

function FoodDetails() {
    const { id } = useParams();
    const { setCart } = useContext(CartContext);
    const navigate = useNavigate();

    const selectedFood = foodsData.find((food) => food.id === Number(id));

    const handleAddCart = () => {
        setCart((prevCart) => {
            const existingFood = prevCart.find((item) => item.id === selectedFood.id);

            if (existingFood) {
                return prevCart.map((item) => item.id === selectedFood.id ? { ...item, quantity: item.quantity + 1 } : item);
            }

            return [...prevCart, { ...selectedFood, quantity: 1 }];
        });
    }

    return (
        <div className="food-details">
            <h1>Food Details</h1>

            <div className="food-details-image">
                <img src={selectedFood.image} alt={selectedFood.name} />
            </div>

            <div className="food-details-info">
                <h2>{selectedFood.name}</h2>
                <p className="food-price">₹ {selectedFood.price}</p>
                <p>{selectedFood.description}</p>
                <button onClick={handleAddCart} className="add-cart-btn">Add to Cart</button>
                <button onClick={() => navigate("/menu")} className="back-menu-btn">Back to Menu</button>
            </div>
        </div>
    )
}

export default FoodDetails; 