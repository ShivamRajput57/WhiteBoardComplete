require("dotenv").config();
const mongoURI = process.env.MONGODB_URI;
const Port = process.env.PORT || 8082;

const express = require("express");

const cors = require("cors");
const app = express();
app.use(
    cors(),
);
app.use(express.json());
const userRoutes = require("./routes/userRoute");
const canvaRoutes = require("./routes/canvaRoutes");

const connectToDatabase = require("./db/db");
try{
    connectToDatabase().then(() => {
        console.log("✅ Connected to MongoDB");
    });
}catch(err){
    console.error("❌ MongoDB connection error:", err);

}

console.log("✅ SERVER.JS RUNNING");
app.use("/", userRoutes);
app.use("/canvases", canvaRoutes);
app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});
