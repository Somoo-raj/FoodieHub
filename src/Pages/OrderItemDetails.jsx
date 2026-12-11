import { useContext } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./OrderItemDetails.css";

function OrderItemDetails() {

    const location = useLocation();

    const isAdmin = location.pathname.startsWith("/admin-item");

    const { orderId, itemIndex } = useParams();

    const { orders, menuFoods } = useContext(CartContext);

    const navigate = useNavigate();

    const order = orders.find((item) => String(item.id) === orderId);

    const food = isAdmin ? order?.items[Number(itemIndex)] : order?.items[Number(itemIndex)];

    const currentFood = menuFoods.find((item) => item.id === food.id);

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
                            {!isAdmin && (
                                <dd>₹{food.price * food.quantity}</dd>
                            )}
                        </div>
                    </dl>

                    <button type="button" onClick={() => navigate(isAdmin ? "/admin" : "/orders")}>
                        {isAdmin ? "Back to Admin" : "Back to Orders"}
                    </button>
                </div>
            </section>
        </main>
    )
}

export default OrderItemDetails;