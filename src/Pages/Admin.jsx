import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "./Admin.css";
import { Link, useNavigate } from "react-router-dom";

function Admin() {

    // Read orders and provide an updater for changing their statuses.
    const { orders, setOrders } = useContext(CartContext);

    // Track the status selected for filtering the complete order list.
    const [selectedStatus, setSelectedStatus] = useState("All");

    const navigate = useNavigate();

    // Calculate dashboard totals from the saved orders.
    const totalOrders = orders.filter((order) => order.status !== "Cancelled").length;

    const placedOrders = orders.filter((order) => order.status === "Placed").length;

    const preparingOrders = orders.filter((order) => order.status === "Preparing").length;

    const deliveredOrders = orders.filter((order) => order.status === "Delivered").length;

    const cancelledOrders = orders.filter((order) => order.status === "Cancelled").length;

    const totalRevenue = orders.filter((order) => order.status === "Delivered")
        .reduce((total, order) => total + order.total, 0);

    // Filter orders according to the selected dashboard card.
    const filteredOrders = orders.filter((order) => {
        if (selectedStatus === "All") return true;

        return order.status === selectedStatus;
    });

    // Sort orders by ID and show only the five newest entries.
    const recentOrders = [...orders]
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

    return (
        <div className="admin-page">
            <h1>Admin Dashboard</h1>

            {/* Display order counts and revenue summary cards. */}
            <div className="admin-summary">
                <div className="summary-card" onClick={() => setSelectedStatus("All")}>
                    <span>🍽️</span>
                    <h3>Total Orders</h3>
                    <h2>{totalOrders}</h2>
                </div>
                <div className="summary-card" onClick={() => setSelectedStatus("Placed")}>
                    <span>📍</span>
                    <h3>Placed</h3>
                    <h2>{placedOrders}</h2>
                </div>
                <div className="summary-card" onClick={() => setSelectedStatus("Preparing")}>
                    <span>👩‍🍳</span>
                    <h3>Preparing</h3>
                    <h2>{preparingOrders}</h2>
                </div>
                <div className="summary-card" onClick={() => setSelectedStatus("Delivered")}>
                    <span>🚚</span>
                    <h3>Delivered</h3>
                    <h2>{deliveredOrders}</h2>
                </div>
                <div className="summary-card" onClick={() => setSelectedStatus("Cancelled")}>
                    <span>❌</span>
                    <h3>Cancel Orders</h3>
                    <h2>{cancelledOrders}</h2>
                </div>
                <div className="summary-card">
                    <span>₹</span>
                    <h3>Total Revenue</h3>
                    <h2>{totalRevenue}</h2>
                </div>
            </div>

            {/* Link to the page that manages custom menu items. */}
            <div className="menu-management-link">
                <h2>Menu Management</h2>

                <Link to="/menu-management">Manage Food Menu</Link>
            </div>

            {/* Show a compact list of the most recent orders. */}
            <div className="recent-orders">
                <h2>Recent Orders</h2>

                {recentOrders.length === 0 ? (
                    <p>No recent orders.</p>
                ) : (
                    recentOrders.map((order) => (
                        <div className="recent-order-card" key={order.id}>
                            <p>Order #{order.id}</p>
                            <p>Date : {order.date}</p>
                            <p>Customer : {order.customer.name}</p>
                            <p>Total : ₹ {order.total}</p>
                            <p>Status : {order.status}</p>
                            <p>Payment Method : {order.paymentMethod}</p>
                            {order.paymentMethod === "UPI" && (
                                <p>UPI App : {order.selectedUPIApp || "N/A"}</p>
                            )}
                            <p className="payment-status">Payment Status : {order.paymentStatus || "N/A"}</p>

                            <div className="admin-order-items">
                                {order.items?.map((item, index) => (
                                    <div key={item.id} className="admin-order-item" onClick={() => navigate(`/admin-item/${order.id}/${index}`)} style={{ cursor: "pointer" }}>
                                        <img src={item.image} alt={item.name} />
                                        <div>
                                            <p>{item.name}</p>
                                            <p>Quantity : {item.quantity}</p>
                                        </div>
                                    </div>
                                ))}

                            </div>

                        </div>
                    ))
                )}
            </div>

            {/* Show all orders or the status-filtered order list. */}
            <h2>Manage Orders</h2>
            {orders.length === 0 ? (
                <p>No orders available.</p>
            ) : (
                filteredOrders.map((order) => (
                    <div className="admin-order-card" key={order.id}>
                        <h3>Order #{order.id}</h3>
                        <p>Date : {order.date}</p>
                        <p>Customer : {order.customer.name}</p>
                        <p>Phone : {order.customer.phone}</p>
                        <p>Total : ₹ {order.total}</p>
                        <p>Status : {order.status || "Placed"}</p>
                        <p>Payment Method : {order.paymentMethod}</p>
                        {order.paymentMethod === "UPI" && (
                            <p>UPI App : {order.selectedUPIApp || "N/A"}</p>
                        )}
                        <p className="payment-status">Payment Status : {order.paymentStatus || "N/A"}</p>

                        <div className="admin-order-items">
                            {order.items?.map((item, index) => (
                                <div key={item.id} className="admin-order-item" onClick={() => navigate(`/admin-item/${order.id}/${index}`)} style={{ cursor: "pointer" }}>
                                    <img src={item.image} alt={item.name} />
                                    <div>
                                        <p>{item.name}</p>
                                        <p>Quantity : {item.quantity}</p>
                                    </div>
                                </div>
                            ))}

                        </div>

                        {order.status === "Cancelled" ? (
                            <p className="order-cancelled">Order Cancelled</p>
                        ) : order.status === "Delivered" ? (
                            <p className="order-deliverd">Delivered Successfully ✓</p>
                        ) : (
                            // Allow admins to move active orders through fulfillment statuses.
                            <select value={order.status || "Placed"} onChange={(e) => {
                                const newStatus = e.target.value;

                                setOrders((prevOrders) => prevOrders.map((item) => String(item.id) === String(order.id) ? { ...item, status: newStatus } : item));
                            }}>
                                <option value="Placed">Placed</option>
                                <option value="Preparing">Preparing</option>
                                <option value="Ready">Ready</option>
                                <option value="Delivered">Delivered</option>
                            </select>
                        )}
                    </div>
                ))
            )}
        </div>
    )
}

export default Admin;