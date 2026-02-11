import productModel from "../models/productModel.mjs";

//Get Products API - /api/v1/products
export const getProducts = async (req, res, next) => {
    const products = await productModel.find({});
    res.json({
        success: true,
        products
    })
}

//Get Single Product API - /api/v1/product/:id
export const getSingleProduct = async (req, res, next) => {
    try {
        const product = await productModel.findById(req.params.id);
        res.json({
            success: true,
            product
        })
    } catch (error) {
        res.status(404).json({
            success: false,
            message: 'Unable to get Product with that ID'
        })
    }
}

