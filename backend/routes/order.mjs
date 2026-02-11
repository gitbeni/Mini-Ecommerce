import express from "express";
import { createOrder } from "../controller/orderController.mjs";

const router = express.Router();

router.route("/orders").post(createOrder);

export default router;