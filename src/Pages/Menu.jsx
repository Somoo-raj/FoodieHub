import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import foodsData from "../data/foods";
import FoodCard from "../components/FoodCard";
import "./Menu.css";

function Menu() {
    const [searchFood, setSearchFood] = useState("");

    const { menuFoods } = useContext(CartContext);

    const [category, setCategory] = useState("All");

    const allFoods = [...foodsData, ...menuFoods];

    const filteredFood = allFoods.filter((food) => {
        const matchSearch = food.name.toLowerCase().includes(searchFood.toLowerCase());
        const matchCategory = category === "All" || food.category === category;
        return matchSearch && matchCategory;
    });

    const categories = ["All", "Fast Food", "Pizza", "Pasta", "Other"];

    return (
        <div className="menu-container">
            <h2>Explore Our Menu</h2>
            <input
                type="text"
                value={searchFood}
                onChange={(e) => setSearchFood(e.target.value)}
                placeholder="Search Food..."
            />

            {searchFood !== "" && (
                <button onClick={() => setSearchFood("")}>Clear Search</button>
            )}

            <div className="menu-categories">
                {categories.map((item) => (
                    <button key={item} onClick={() => setCategory(item)} className={category === item ? "active" : ""}>{item}</button>
                ))}
            </div>

            <div className="menu-foods">
                {filteredFood.length === 0 ? (
                    <p>No food found. Try another search!</p>
                ) : (
                    filteredFood.map((food) => (<FoodCard key={food.id} food={food} />))
                )}
            </div>
        </div>
    )
}

export default Menu;