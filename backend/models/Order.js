// order schema defines customer orders are stored in MongoDB.
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  // link this order to the logged-in user.
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.Mixed,
    },
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    deliveryType: {
      type: String,
      required: true,
    },
    paymentMethod: {
      type: String,
      required: true,
    },
    paymentStatus: {
      type: String,
    },
    selectedUPIApp: {
      type: String,
    },
    items: [
      {
        id: String,
        name: String,
        image: String,
        quantity: Number,
        price: Number,
      },
    ],
    total: {
      type: Number,
      required: true,
    },
    date: {
      type: String,
      default: () => new Date().toISOString(),
    },
    status: {
      type: String,
      default: "Placed",
    },
  },
  { timestamps: true },
);

// create and export the order model.
module.exports = mongoose.model("Order", orderSchema);
