import mongoose from "mongoose";

let cachedPromise = null;

const connectToDatabase = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!process.env.MONGODB_URL) {
        throw new Error("MONGODB_URL environment variable is not set");
    }

    if (!cachedPromise) {
        cachedPromise = mongoose.connect(process.env.MONGODB_URL).catch((error) => {
            cachedPromise = null;
            throw error;
        });
    }

    await cachedPromise;
    return mongoose.connection;
};

export default connectToDatabase;
