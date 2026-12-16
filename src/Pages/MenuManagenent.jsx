import "./MenuManagenent.css";
import { useState, useContext, useRef } from "react";
import { CartContext } from "../context/CartContext";

// Compress an uploaded image before storing it in browser local storage.
async function compressImage(file) {
    const bitmap = await createImageBitmap(file);

    const canvas = document.createElement("canvas");

    const maxSize = 800;
    // Scale the image down only when it exceeds the maximum dimension.
    const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));

    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);

    const ctx = canvas.getContext("2d");

    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    bitmap.close();

    // Convert the resized image to a compact JPEG data URL.
    return canvas.toDataURL("image/jpeg", 0.7);
}

function MenuManagenent() {
    // Store values for adding or editing one custom food.
    const [foodData, setFoodData] = useState({
        name: "",
        price: "",
        category: "",
        image: null,
        description: "",
    });

    // Track the ID being edited; null means a new food is being added.
    const [editId, setEditId] = useState(null);

    const formRef = useRef(null);

    // Access custom menu items and their updater.
    const { menuFoods, setMenuFoods } = useContext(CartContext);

    // Track menu search and filter selections.
    const [searchFood, setSearchFood] = useState("");

    const [filterCategory, setFilterCayegory] = useState("All");

    const [filterStatus, setFilterStatus] = useState("All");

    // Validate the form and either add a food or update the selected food.
    const handleAddFood = (e) => {
        e.preventDefault();

        if (!foodData.name.trim() || !foodData.price || !foodData.category || !foodData.image) {
            alert("Please fill all fields");
            return;
        }

        if (editId !== null) {
            // Replace the matching food while preserving its availability status.
            setMenuFoods((prevFoods) => prevFoods.map((food) => String(food.id) === String(editId) ? { ...foodData, id: editId, price: Number(foodData.price), isAvailable: food.isAvailable ?? true, } : food));
        } else {
            // Append a new food with a timestamp-based ID and available status.
            setMenuFoods((prevFoods) => [
                ...prevFoods, {
                    ...foodData, id: Date.now(), price: Number(foodData.price), isAvailable: true,
                },
            ]);
        }
        setFoodData({
            name: "",
            price: "",
            category: "",
            image: null,
            description: "",
        });

        setEditId(null);
    };

    // Apply search, category, and availability filters to custom foods.
    const filterFoods = menuFoods.filter((food) => {
        const matchSearch = food.name.toLowerCase().includes(searchFood.toLowerCase());
        const matchCategory = filterCategory === "All" || food.category === filterCategory;
        const matchStatus = filterStatus === "All" || (filterStatus === "Available" && food.isAvailable !== false) || (filterStatus === "Unavailable" && food.isAvailable === false);
        return matchSearch && matchCategory && matchStatus;
    });

    return (
        <div className="menu-management">
            <h1>Menu Management</h1>

            <form
                ref={formRef}
                className="add-food-form"
                onSubmit={handleAddFood} >
                <h2>Add New Food</h2>

                <input
                    type="text"
                    placeholder="Food Name"
                    value={foodData.name}
                    onChange={(e) => setFoodData({ ...foodData, name: e.target.value })} />

                <input
                    type="number"
                    placeholder="Food Price"
                    value={foodData.price}
                    onChange={(e) => setFoodData({ ...foodData, price: e.target.value })}
                />

                <textarea
                    placeholder="Enter food description"
                    value={foodData.description}
                    onChange={(e) => setFoodData({ ...foodData, description: e.target.value })}
                />

                <select
                    value={foodData.category}
                    onChange={(e) => setFoodData({ ...foodData, category: e.target.value })} >

                    <option value="" disabled>Select Category</option>
                    <option value="Fast Food">Fast Food</option>
                    <option value="Pizza">Pizza</option>
                    <option value="Pasta">Pasta</option>
                    <option value="Other">Other</option>
                </select>

                <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                        const file = e.target.files[0];

                        if (!file) return;

                        // Compress the selected image and save it in form state.
                        const compressedImage = await compressImage(file);
                        console.log(compressedImage.slice(0, 50));


                        setFoodData((prev) => ({
                            ...prev, image: compressedImage,
                        }));
                    }}
                />

                <button type="submit"> {editId !== null ? "Update Food" : "Add Food"}</button>
            </form>

            <div className="food-filters">
                {/* Provide search and filter controls for the admin menu list. */}
                <input
                    type="text"
                    placeholder="Search Food..."
                    value={searchFood}
                    onChange={(e) => setSearchFood(e.target.value)}
                />

                <select value={filterCategory} onChange={(e) => setFilterCayegory(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Fast Food">Fast Food</option>
                    <option value="Pizza">Pizza</option>
                    <option value="Pasta">Pasta</option>
                    <option value="Other">Other</option>
                </select>

                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                </select>

                {/* Reset every menu filter to its default value. */}
                <button onClick={() => {
                    setSearchFood("");
                    setFilterCayegory("All");
                    setFilterStatus("All");
                }}>Clear Filters</button>
            </div>

            <div className="food-list">
                <h2 className="food-list-heading">Food List</h2>
                {/* Render filtered menu items and their management actions. */}
                {filterFoods.map((food) => (
                    <div key={food.id} className="managed-food-card">

                        {/* Food Image */}
                        {typeof food.image === "string" && food.image && (
                            <img
                                className="managed-food-image"
                                src={food.image}
                                alt={food.name}
                            />
                        )}

                        {/* Only name below image */}
                        <h3 className="managed-food-name">{food.name}</h3>

                        <div className="managed-food-info">

                            <div className="managed-food-row">
                                <span>Description</span>
                                <span>{food.description || "No description"}</span>
                            </div>

                            <div className="managed-food-row">
                                <span>Category</span>
                                <span>{food.category}</span>
                            </div>

                            <div className="managed-food-row">
                                <span>Status</span>
                                <span className={food.isAvailable ? "available" : "unavailable"}>
                                    {food.isAvailable ? "Available" : "Unavailable"}
                                </span>
                            </div>

                            <div className="managed-food-row managed-food-price">
                                <strong>Price</strong>
                                <strong>₹{food.price}</strong>
                            </div>

                        </div>

                        <div className="managed-food-actions">

                            <button onClick={() => setMenuFoods((prevFoods) =>
                                prevFoods.map((item) =>
                                    String(item.id) === String(food.id)
                                        ? { ...item, isAvailable: !item.isAvailable }
                                        : item
                                )
                            )}>
                                {food.isAvailable ? "Mark Unavailable" : "Mark Available"}
                            </button>

                            <button onClick={() => {
                                setFoodData({
                                    name: food.name,
                                    price: food.price,
                                    description: food.description,
                                    category: food.category,
                                    image: food.image,
                                });

                                setEditId(food.id);
                                formRef.current?.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                });
                            }}>
                                Edit
                            </button>

                            <button onClick={() => setMenuFoods((prevFoods) =>
                                prevFoods.filter((item) =>
                                    String(item.id) !== String(food.id)
                                )
                            )}>
                                Delete
                            </button>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MenuManagenent;
