import { ClipboardCheck, ChefHat, PackageCheck, Bike } from "lucide-react";
import { useContext } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./OrderItemDetails.css";

function OrderItemDetails() {

    const location = useLocation();

    const isCartItem = location.state?.fromCart === true;

    const isAdmin = location.pathname.startsWith("/admin-item");

    const isProfileOrder = location.state?.fromProfile;

    // const isOrder = location.pathname.startsWith("/order-item");

    const { orderId, itemIndex } = useParams();

    const { orders, menuFoods, cart } = useContext(CartContext);

    const navigate = useNavigate();

    const orderStages = ["Placed", "Preparing", "Ready", "Delivered"];

    const stageIcons = [ClipboardCheck, ChefHat, PackageCheck, Bike];

    const currentStages = orderStages.indexOf(orders.status || "Placed");

    const order = orders.find((item) => String(item.id) === String(orderId));

    const food = isCartItem ? cart[Number(itemIndex)] : order?.items[Number(itemIndex)];

    const currentFood = menuFoods.find((item) => String(item.id) === String(food?.id));

    if (!food) {
        return (
            <main className="order-item-details">
                <div className="order-item-not-found">
                    <h2>Item not found</h2>
                    <p>The item you requested is no longer available.</p>
                    <button type="button" onClick={() => navigate("/orders")}>
                        Back to Orders
                    </button>
                </div>
            </main>
        )
    }

    return (
        <main className="order-item-details">
            <section className="order-item-detail-card" aria-labelledby="order-item-title">
                <div className="order-item-image-wrap">
                    <img src={food.image} alt={food.name} />
                </div>

                <div className="order-item-content">
                    <p className="order-item-eyebrow">Order item</p>
                    <h1 id="order-item-title">{food.name}</h1>
                    <span>{food.description}</span>

                    <dl className="order-item-summary">
                        <div>
                            <dt>Price</dt>
                            <dd>₹{food.price}</dd>
                        </div>
                        <div>
                            <dt>Quantity</dt>
                            <dd>{food.quantity}</dd>
                        </div>
                        <div>
                            <dt>Availability</dt>
                            {currentFood?.isAvailable ? <dd style={{ color: "green" }}>Available</dd> : <dd style={{ color: "red" }}>Unavailable</dd>}
                        </div>
                        <div className="order-item-total">
                            <dt>Total</dt>
                            <dd>₹{food.price * food.quantity}</dd>
                        </div>
                    </dl>

                    {!isAdmin && (
                        <div className="order-progress">
                            {orderStages.map((stage, index) => (
                                <div className="progress-step" key={stage}>
                                    <div className={`progress-circle ${index <= currentStages ? "active" : ""}`}>
                                        {(() => {
                                            const StageIcon = stageIcons[index];
                                            return <StageIcon size={22} />;
                                        })()}
                                    </div>
                                    <span>{stage}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    <button type="button" onClick={() => {
                        if (isAdmin) {
                            navigate("/admin");
                        } else if (isCartItem) {
                            navigate("/cart");
                        } else if (isProfileOrder) {
                            navigate("/profile", {
                                state: { activeSection: "My Orders" }
                            });
                        } else {
                            navigate("/orders")
                        }
                    }}>
                        {isAdmin ? "Back to Admin" : isCartItem ? "Back to Cart" : isProfileOrder ? "Back to My Orders" : "Back to Orders"}
                    </button>
                </div>
            </section>
        </main >
    )
}

export default OrderItemDetails;