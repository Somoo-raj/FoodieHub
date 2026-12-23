import React from "react";
import { useState, useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import "./CheckOut.css";

function Checkout() {

    // Store customer details while the checkout form is being edited.
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        landmark: "",
        city: "",
        pincode: "",
    });

    // Store the validated customer details used for the order.
    const [submittedData, setSubmittedData] = useState(null);

    // Control whether submitted customer details can be edited.
    const [isEditing, setIsEditing] = useState(false);

    // Access cart data and the functions that update cart and orders.
    const { cart, setCart, setOrders } = useContext(CartContext);

    // Track whether the customer chooses delivery or pickup.
    const [deliveryType, setDeliveryType] = useState("delivery");

    // Set the default payment option whenever the delivery type changes.
    useEffect(() => {
        setPaymentMethod(
            deliveryType === "delivery" ? "COD" : "Cash at Counter"
        );
    }, [deliveryType]);

    // Store the selected payment method.
    const [paymentMethod, setPaymentMethod] = useState("COD");

    // Track whether the order has been successfully placed.
    const [orderPlaced, setOrderPlaced] = useState(false);

    // prevent multiple order request while one is processing.
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);

    // Control visibility of the UPI application choices.
    const [showUPIApps, setShowUPIApps] = useState(false);

    // Store the UPI application selected by the customer.
    const [selectedUPIApp, setSelectedUPIApp] = useState("");

    // Prevent repeated order placement after a successful UPI payment.
    const [isOrderPlaced, setIsOrderPlaced] = useState(false);

    // Calculate the complete cart amount.
    const totalPrice = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    // Open UPI choices first, or place the order for other payment methods.
    const handlePayment = () => {
        if (paymentMethod === "UPI") {
            setShowUPIApps(true);
            return;
        }

        handlePlaceOrder();
    }

    // save the order in MongoDB before clearing the cart.
    const handlePlaceOrder = async () => {
        // preven duplicate requests.
        if (isPlacingOrder || isOrderPlaced) return;
        if (paymentMethod === "UPI" && !selectedUPIApp) {
            alert("Please select a UPI app");
            return;
        }

        setIsPlacingOrder(true);

        try {
            // get the login token from browser storage.
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login before placing an order.");
                return;
            }

            // prepare the order data for the backend.
            const newOrder = {
                id: Date.now(),
                customer: submittedData,
                deliveryType: deliveryType,
                paymentMethod: paymentMethod,
                paymentStatus: paymentMethod === "UPI" ? "Payment Successful" : paymentMethod === "COD" ? "Pay on Delivery" : "Pay at Counter",
                selectedUPIApp: paymentMethod === "UPI" ? selectedUPIApp : "",
                items: cart,
                total: totalPrice,
                date: new Date().toLocaleString(),
                status: "Placed",
            };

            // send the order to the backend.
            const response = await fetch(`${import.meta.env.VITE_API_URL}/orders`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(newOrder),
                }
            );

            const data = await response.json();
            // stop if the backend returns an error.
            if (!response.ok) {
                throw new Error(data.message || "Failed to place order");
            }

            // update react state only after successfull database save.
            setOrders((prevOrders) => [
                ...prevOrders,
                data.order,
            ]);

            setOrderPlaced(true);
            setIsOrderPlaced(true);
            setCart([]);

        } catch (error) {
            console.log("Order Error:", error);
            alert(error.message || "Something went wrong. Please try again.");

        } finally {
            setIsPlacingOrder(false);
        }

    };

    // Validate customer details and prepare them for payment and order creation.
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.phone || (deliveryType === "delivery" && !formData.address)) {
            alert("Please fill all required fields");
            return;
        }

        setSubmittedData(formData);

        // Log submitted details for development debugging.
        console.log(formData);

        setFormData({
            name: "",
            phone: "",
            address: "",
            landmark: "",
            city: "",
            pincode: "",
        });

    }

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>

            {/* Let the customer choose home delivery or self pickup. */}
            <div className="delivery-options">
                <h2>Choose Delivery Option</h2>

                <label>
                    <input
                        type="radio"
                        name="delivery"
                        value="delivery"
                        checked={deliveryType === "delivery"}
                        onChange={(e) => setDeliveryType(e.target.value)}
                    />
                    Home Delivery
                </label>

                <label>
                    <input
                        type="radio"
                        name="delivery"
                        value="pickup"
                        checked={deliveryType === "pickup"}
                        onChange={(e) => setDeliveryType(e.target.value)}
                    />
                    Self Pickup
                </label>

            </div>

            {/* Collect required customer details and delivery address fields. */}
            <form className="checkout-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={formData.name}
                    placeholder="Enter your name"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                    type="tel"
                    value={formData.phone}
                    placeholder="Enter mobile number"
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                {deliveryType === "delivery" && (
                    <>
                        <textarea
                            type="text"
                            placeholder="Enter delivery address"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        />

                        <input
                            type="text"
                            placeholder="Enter Landmark"
                            value={formData.landmark}
                            onChange={(e) => setFormData({
                                ...formData, landmark: e.target.value
                            })}
                        />

                        <input
                            type="text"
                            placeholder="Enter your city"
                            value={formData.city}
                            onChange={(e) => setFormData({
                                ...formData, city: e.target.value
                            })}
                        />

                        <input
                            type="text"
                            placeholder="Enter PIN Code"
                            value={formData.pincode}
                            onChange={(e) => setFormData({
                                ...formData, pincode: e.target.value
                            })}
                        />
                    </>
                )}

                <button type="submit">Continue</button>
            </form>

            {/* Show payment choices only after customer details are submitted. */}
            {submittedData && (
                <>
                    <div className="payment-options">
                        <h2>Select Payment Method</h2>

                        {deliveryType === "delivery" ? (
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="COD"
                                    checked={paymentMethod === "COD"}
                                    onChange={(e) => {
                                        setPaymentMethod(e.target.value);
                                        setShowUPIApps(false);
                                        setSelectedUPIApp("");
                                    }}
                                />
                                Cash on Delivery
                            </label>
                        ) : (
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="Cash at Counter"
                                    checked={paymentMethod === "Cash at Counter"}
                                    onChange={(e) => {
                                        setPaymentMethod(e.target.value);
                                        setShowUPIApps(false);
                                        setSelectedUPIApp("");
                                    }}
                                />
                                Cash at Counter
                            </label>
                        )}

                        <label className="payment-option">
                            <input
                                type="radio"
                                name="payment"
                                value="UPI"
                                checked={paymentMethod === "UPI"}
                                onChange={(e) => {
                                    setPaymentMethod(e.target.value);
                                    setShowUPIApps(e.target.value === "UPI");
                                    setSelectedUPIApp("");
                                }}
                            />
                            UPI
                        </label>

                    </div>

                    {showUPIApps && (
                        <>
                            {/* Let the customer select a UPI application. */}
                            <div className="upi-apps">
                                <h2>Select UPI App</h2>

                                <button type="button" className={selectedUPIApp === "PhonePe" ? "upi-active" : ""} onClick={() => setSelectedUPIApp("PhonePe")}>PhonePe</button>

                                <button type="button" className={selectedUPIApp === "Google Pay" ? "upi-active" : ""} onClick={() => setSelectedUPIApp("Google Pay")}>Google Pay</button>

                                <button type="button" className={selectedUPIApp === "Paytm" ? "upi-active" : ""} onClick={() => setSelectedUPIApp("Paytm")}>Paytm</button>

                                <button type="button" className={selectedUPIApp === "Other UPI" ? "upi-active" : ""} onClick={() => setSelectedUPIApp("Other UPI")}>Other UPI</button>
                            </div>

                            {selectedUPIApp && !isOrderPlaced && (
                                <button type="button" className="pay-now-btn" onClick={handlePlaceOrder} disabled={isPlacingOrder}>{isPlacingOrder ? "Processing..." : "Pay Now"}</button>
                            )}

                            {isOrderPlaced && (
                                <p className="payment-success">✓ Payment Successful!</p>
                            )}

                        </>
                    )}

                </>
            )}

            {/* Display submitted details in editable or read-only form. */}
            {submittedData && (
                <div className="customer-details">
                    <h2>Customer Details</h2>
                    {isEditing ? (
                        <>
                            <input
                                value={submittedData.name}
                                onChange={(e) => setSubmittedData({ ...submittedData, name: e.target.value })}
                            />

                            <input
                                value={submittedData.phone}
                                onChange={(e) => setSubmittedData({ ...submittedData, phone: e.target.value })}
                            />

                            {deliveryType === "delivery" && (
                                <>
                                    <textarea
                                        value={submittedData.address}
                                        onChange={(e) => setSubmittedData({ ...submittedData, address: e.target.value })}
                                    />

                                    <input
                                        value={submittedData.landmark || ""}
                                        onChange={(e) => setSubmittedData({
                                            ...submittedData, landmark: e.target.value
                                        })}
                                    />

                                    <input
                                        value={submittedData.city || ""}
                                        onChange={(e) => setSubmittedData({
                                            ...submittedData, city: e.target.value
                                        })}
                                    />

                                    <input
                                        value={submittedData.pincode || ""}
                                        onChange={(e) => setSubmittedData({
                                            ...submittedData, pincode: e.target.value
                                        })}
                                    />
                                </>
                            )}
                        </>
                    ) : (
                        <>
                            <p>Name : {submittedData.name}</p>
                            <p>Phone : {submittedData.phone}</p>
                            {deliveryType === "delivery" && (
                                <>
                                    <p>Address : {submittedData.address}</p>
                                    <p>Landmark : {submittedData.landmark || "N/A"}</p>
                                    <p>City : {submittedData.city}</p>
                                    <p>PIN Code : {submittedData.pincode}</p>
                                </>
                            )}
                        </>
                    )}

                    {isEditing ? (
                        <button onClick={() => setIsEditing(false)}>Save Changes</button>
                    ) : (
                        <button onClick={() => setIsEditing(true)}>Edit Details</button>
                    )}
                </div>
            )}

            {/* Show cart items, totals, and the final order action. */}
            {submittedData && !orderPlaced && (
                <div className="order-summary">
                    <h2>Order Summary</h2>

                    {cart.map((item) => (
                        <div className="summary-item" key={item.id}>
                            <img src={item.image} alt={item.name} />

                            <div className="summary-info">
                                <h3>{item.name}</h3>
                                <p>₹ {item.price} x {item.quantity}</p>
                                <p>Subtotal : ₹ {item.price * item.quantity}</p>
                            </div>
                        </div>
                    ))}

                    <h3 className="summary-total">Total : ₹ {totalPrice}</h3>
                    {paymentMethod !== "UPI" && (
                        <button className="place-order-btn" onClick={handlePayment} disabled={isPlacingOrder}>{isPlacingOrder ? "Placing Order..." : "Place Order"}</button>
                    )}
                </div>
            )}

            {/* Confirm successful order placement. */}
            {orderPlaced && (
                <div className="order-success">
                    <h2>🎉 Order Placed Successfully!</h2>
                    <p>Thank you for ordering with FoodieHub.</p>
                </div>
            )}
        </div>
    )
}

export default Checkout;