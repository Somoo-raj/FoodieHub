import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Orders.css";

function Orders() {
    // Access saved orders and the cart updater.
    const { orders, setCart, menuFoods } = useContext(CartContext);

    const navigate = useNavigate();

    // Add every item from a cancelled order back into the cart.
    const handleReorder = (order) => {
        setCart((prevCart) => {
            const updatedCart = [...prevCart];

            order.items.forEach((item) => {
                const existingFood = updatedCart.find((food) => food.id === item.id);

                if (existingFood) {
                    // Increase quantity when the item already exists in the cart.
                    existingFood.quantity += 1;
                } else {
                    // Add a new item with one unit.
                    updatedCart.push({ ...item, quantity: 1 });
                }
            });
            return updatedCart;
        });
    };

    return (
        <div className="orders-page">
            <h1>My Orders</h1>

            {/* Show an empty state or render the customer's order history. */}
            {orders.length === 0 ? (
                <p>No orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div className="order-card" key={order.id}>
                        <h2>Order #{order.id}</h2>

                        <p>Date : {order.date}</p>
                        <p>Name : {order.customer.name}</p>
                        <p>Delivery : {" "} {order.deliveryType === "delivery" ? "Home Delivery" : "Self Pickup"}</p>
                        <p>Status : {order.status || "Placed"}</p>

                        <h3>Total : ₹ {order.total}</h3>

                        <div className="order-items">
                            {/* Render every item included in the order. */}
                            {order.items.map((item, index) => (
                                <div className="order-item" key={item.id} onClick={() => navigate(`/order-item/${order.id}/${index}`)} style={{ cursor: "pointer" }}>
                                    <img src={item.image} alt={item.name} />

                                    <div>
                                        <p>{item.name}</p>
                                        <p>Quantity : {item.quantity}</p>
                                        {order.items?.map((item) => {
                                            const currentFood = menuFoods.find((food) => String(food.id) === String(item.id));

                                            return (
                                                <p key={item.id} style={{ color: "red" }}>
                                                    {currentFood?.isAvailable === false && "Unavailable"}
                                                </p>
                                            )
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link to={`/order/${order.id}`}>
                            View Details
                        </Link>
                        {/* Allow cancelled orders to be added to the cart again. */}
                        {order.status === "Cancelled" && (
                            <button className="reorder-btn" onClick={() => handleReorder(order)}>Order Again</button>
                        )}
                    </div>
                ))
            )
            }
        </div>
    )
}

export default Orders;