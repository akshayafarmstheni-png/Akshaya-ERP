require("dotenv").config();

const http = require("http");
const app = require("./src/app");
const connectDB = require("./src/config/database");

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {

        // Connect MongoDB
        await connectDB();

        // Create HTTP Server
        const server = http.createServer(app);

        server.listen(PORT, () => {

            console.log("========================================");
            console.log("🚀 Akshaya AI CRM Started Successfully");
            console.log("========================================");
            console.log(`🌐 Server : http://localhost:${PORT}`);
            console.log(`🌍 Environment : ${process.env.NODE_ENV || "development"}`);
            console.log(`📦 Port : ${PORT}`);
            console.log("========================================");

        });

        // Handle server errors
        server.on("error", (err) => {

            console.error("Server Error");
            console.error(err);

        });

    } catch (err) {

        console.error("Application Startup Failed");
        console.error(err);

        process.exit(1);

    }
}

startServer();