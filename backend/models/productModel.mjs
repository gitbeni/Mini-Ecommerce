import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
        name: { type: String },
        price: { type: String },
        description: { type: String },
        ratings: { type: String },
        images: [
            {
                image: { type: String }
            }
        ],
        category: { type: String },
        seller: { type: String },
        stock: { type: String },
        numOfReviews: { type: String },
        createdAt: {
            type: Date,
            default: Date.now
        }
    });

const Product = mongoose.model("Product", productSchema);

export default Product;