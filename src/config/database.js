const mongoose = require("mongoose");

async function connectDB() {
    try {

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("====================================");
        console.log("MongoDB Connected Successfully");
        console.log("Database :", mongoose.connection.name);
        console.log("====================================");

    } catch (error) {

        console.error("MongoDB Connection Failed");
        console.error(error.message);

        process.exit(1);
    }
}

module.exports = connectDB;