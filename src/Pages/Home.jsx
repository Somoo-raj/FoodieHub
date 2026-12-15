import { useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import FoodCard from "../components/FoodCard";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";
import "./Home.css";

function Home() {
    const navigate = useNavigate();

    // Track the selected category and search text.
    const [category, setCategory] = useState("All");

    const [search, setSearch] = useState("");

    // Store foods fetched from the external meal API.
    const [apiFoods, setApiFoods] = useState([]);

    // Read administrator-created menu foods from shared context.
    const { menuFoods } = useContext(CartContext);

    // Fetch Canadian meals once when the home page mounts.
    useEffect(() => {
        const fetchFood = async () => {
            try {
                const response = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?a=Canadian");

                const data = await response.json();

                // Convert API fields into the format used by FoodCard.
                const formattedFoods = (data.meals || []).map((meal) => ({
                    id: meal.idMeal,
                    name: meal.strMeal,
                    image: meal.strMealThumb,
                    price: 159,
                    category: "Other",
                }));

                setApiFoods(formattedFoods);

            } catch (error) {
                // Report API failures without stopping the rest of the page.
                console.log("API Error:", error);
            }
        };

        fetchFood();
    }, []);

    // Combine built-in, API, and custom menu foods.
    const allFoods = [...apiFoods, ...menuFoods];

    // Apply both category and name-search filters.
    const filteredFood = allFoods.filter((food) => {
        const matchCategory = category === "All" || food.category === category;
        const matchSearch = food.name.toLowerCase().includes(search.toLowerCase());

        return matchCategory && matchSearch;
    });

    return (
        <>
            {/* Display the main promotional section and menu navigation action. */}
            <section className="hero-section">
                <h1>Every Bite, A Little Happiness.</h1>
                <p>Fresh, tasty meals delivered straight to your door.</p>
                <button onClick={() => navigate("/menu")}>Order Now</button>
            </section>

            {/* Display searchable and filterable popular dishes. */}
            <section className="popular-dishes">
                <h2>Popular Dishes</h2>

                <SearchBar search={search} setSearch={setSearch} />
                <CategoryFilter selectedCategory={category} setSelectedCategory={setCategory} />

                <div className="food-container">
                    {filteredFood.length === 0 ? (
                        <p className="no-food-found">No food found. Try another search!</p>
                    ) : (
                        filteredFood.map((food) => (
                            <FoodCard key={food.id} food={food} />
                        ))
                    )}
                </div>
            </section>
        </>
    )
}

export default Home;