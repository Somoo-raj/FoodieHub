import { useState, useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";
import foodsData from "../data/foods";
import FoodCard from "../components/FoodCard";
import "./Menu.css";

function Menu() {
    // Track the user's search text and selected category.
    const [searchFood, setSearchFood] = useState("");

    const { menuFoods } = useContext(CartContext);

    const [category, setCategory] = useState("All");

    // Combine built-in and administrator-created foods.
    const allFoods = useMemo(() => [...foodsData, ...menuFoods], [menuFoods]);

    // Keep only foods that match both search and category filters.
    const filteredFood = useMemo(() => {
        return allFoods.filter((food) => {
            const matchSearch = food.name.toLowerCase().includes(searchFood.toLowerCase());
            const matchCategory = category === "All" || food.category === category;
            return matchSearch && matchCategory;
        })
    }, [allFoods, searchFood, category]);

    // const filteredFood = allFoods.filter((food) => {
    //     const matchSearch = food.name.toLowerCase().includes(searchFood.toLowerCase());
    //     const matchCategory = category === "All" || food.category === category;
    //     return matchSearch && matchCategory;
    // });

    // Define the categories shown by the menu filter controls.
    const categories = ["All", "Fast Food", "Pizza", "Pasta", "Other"];

    return (
        <div className="menu-container">
            <h2>Explore Our Menu</h2>
            {/* Update search results as the user types. */}
            <input
                type="text"
                value={searchFood}
                onChange={(e) => setSearchFood(e.target.value)}
                placeholder="Search Food..."
            />

            {/* Offer a quick action to clear an active search. */}
            {searchFood !== "" && (
                <button onClick={() => setSearchFood("")}>Clear Search</button>
            )}

            {/* Render category buttons and highlight the active category. */}
            <div className="menu-categories">
                {categories.map((item) => (
                    <button key={item} onClick={() => setCategory(item)} className={category === item ? "active" : ""}>{item}</button>
                ))}
            </div>

            {/* Render matching foods or an empty-results message. */}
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