import mongoose from "mongoose";
import env from "./env.js";


const connectdb = async () => {
    try {
        const conn = await mongoose.connect(env.MONGO_URI);

        console.log(`MongoDB connected: ${conn.connection.host}`);
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
    }
};

export default connectdb;