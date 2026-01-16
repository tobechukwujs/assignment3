const mongoose = require('mongoose');

const connectDB = async () => {
    const uri = process.env.MONGO_URI;
    if(!uri) {
        console.error("Mongo URI is not set in environment variables");
        process.exit(1);
    }
    
    try {
        await mongoose.connect(uri);
        console.log("MongoDB has connected successfully");
    } catch(err) {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;