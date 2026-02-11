import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { connectDatabase } from "./config/connectdatabase.mjs";

const app = express();

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({
    path: path.join(__dirname, "config", "config.env"),
});

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

// Static imports (BEST PRACTICE)
import products from "./routes/product.mjs";
import orders from "./routes/order.mjs";

connectDatabase();

// Middlewares
app.use(express.json());

// Routes
app.use("/api/v1", products);
app.use("/api/v1", orders);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} in ${NODE_ENV} mode`);
});

export default app;
