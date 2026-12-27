import { ClipboardCheck, ChefHat, PackageCheck, Bike } from "lucide-react";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./OrderDetails.css";

function OrderDetails() {
    // Read the order ID from the route.
    const { id } = useParams();

    // Access saved orders and the order updater.
    const { orders, setOrders, menuFoods } = useContext(CartContext);

    const navigate = useNavigate();

    // Find the order matching the route parameter.
    const order = orders.find((item) => item.id === Number(id));

    // Define the sequence used for order tracking.
    const statusSteps = ["Placed", "Preparing", "Ready", "Delivered"];

    const stageIcons = [ClipboardCheck, ChefHat, PackageCheck, Bike];

    const currentStages = statusSteps.indexOf(orders.status || "Placed");

    // Display a fallback when the requested order does not exist.
    if (!order) {
        return <h2>Order not found!</h2>
    }

    // Convert the current status into its progress-step index.
    const currentStep = statusSteps.indexOf(order.status || "Placed");

    const hasUnavailableItem = order.items.some((item) => {
        const currentFood = menuFoods.find((food) => String(food.id) === String(item.id));

        return currentFood?.isAvailable === false;
    });

    // Ask for confirmation and mark the order as cancelled.
    const handleCancelOrder = () => {
        const confirmCancel = window.confirm("Are you sure you want to cancel this order?");

        if (!confirmCancel) return;

        setOrders((prevOrders) => prevOrders.map((item) => item.id === Number(id) ? { ...item, status: "Cancelled" } : item));
        navigate("/orders");
    };

    return (
        <div className="order-details">
            <h1>Order Details</h1>

            <h2>Order #{order.id}</h2>

            <p>Date : {order.date}</p>
            <h3>Customer Details</h3>
            <p>Name : {order.customer.name}</p>
            <p>Phone : {order.customer.phone}</p>
            <p>Delivery : {order.deliveryType === "delivery" ? "Home Delivery" : "Self Pickup"}</p>
            <p>Payment Method : {order.paymentMethod || "N/A"}</p>
            {order.paymentMethod === "UPI" && (
                <p>UPI App : {order.selectedUPIApp || "N/A"}</p>
            )}
            <p className="payment-status">Payment Status : {order.paymentStatus || "N/A"}</p>

            {order.deliveryType === "delivery" && (
                <>
                    <p>Address : {order.customer.address}</p>
                    <p>Landmark : {order.customer.landmark || "N/A"}</p>
                    <p>City : {order.customer.city}</p>
                    <p>PIN Code : {order.customer.pincode}</p>
                </>
            )}

            <h3>Order Items</h3>

            {/* Render each item with quantity and subtotal. */}
            {order.items.map((item, index) => (
                <div key={item.id} className="order-item-card" onClick={() => navigate(`/order-item/${order.id}/${index}`)} style={{ cursor: "pointer" }}>
                    <img src={item.image} alt={item.name} />
                    <p> {item.name} x {item.quantity} Qty.</p>
                    <p>₹ {item.price * item.quantity}</p>
                </div>
            ))}

            <h2 className="order-total">Total Amount : ₹ {order.total}</h2>

            {hasUnavailableItem ? (
                <div className="order-tracking">
                    <h3 style={{ color: 'red', letterSpacing: '1px' }}>Item Unavailable</h3>
                </div>
            ) : (
                <div className="order-tracking">
                    <h3>Track Your Order</h3>

                    {/* Show cancellation status or the fulfillment progress steps. */}
                    {order.status === "Cancelled" ? (
                        <p>Order Canelled</p>
                    ) : (
                        <div className="tracking-steps">
                            {statusSteps.map((step, index) => (
                                <div key={step} className={index <= currentStep ? "step active" : "step"}>
                                    <div className={`progress-circle ${index <= currentStep ? "active" : ""}`}>
                                        {(() => {
                                            const StageIcon = stageIcons[index];
                                            return <StageIcon size={22} />;
                                        })()}
                                    </div>
                                    <p>{step}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Allow cancellation only for active, non-delivered orders. */}
            {order.status !== "Cancelled" && order.status !== "Delivered" && (
                <button className="cancel-order-btn" onClick={handleCancelOrder}>Cancel Order</button>
            )}

            {order.status === "Cancelled" && (
                <p> This order has been cancelled.</p>
            )}
        </div >
    )
}

export default OrderDetails;