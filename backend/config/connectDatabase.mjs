import mongoose from "mongoose";

export const connectDatabase = async () => {
    try{
        const con = await mongoose.connect(process.env.DB_URL);
        console.log(`mongoDB connected: ${con.connection.host}`);
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1); // Stop the server
    }
};