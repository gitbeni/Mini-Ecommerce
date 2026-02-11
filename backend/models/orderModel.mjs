import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    cartItems: {
        type: Array,
        required: true
    },
    amount: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: "Pending"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Order = mongoose.model("Order", orderSchema);

export default Order;