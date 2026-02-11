import orderModel from "../models/orderModel.mjs";

//Create Order - /api/v1/order 
export const createOrder = async (req, res, next) => {
    const cartItems = req.body;
    const amount = Number(cartItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0)).toFixed(2);
    const status = 'pending';
    const order = await orderModel.create({cartItems, amount, status})

    res.json({
        success: true,
        order
    });   
};
