require("dotenv").config();
const mongoURI = process.env.MONGODB_URI;
const Port = process.env.PORT || 8082;

const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

// 🔥 FIX HERE
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

const userRoutes = require("./routes/userRoute");
const canvaRoutes = require("./routes/canvaRoutes");

const connectToDatabase = require("./db/db");
connectToDatabase()
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

console.log("✅ SERVER.JS RUNNING");

app.use("/canvases", canvaRoutes);
app.use("/", userRoutes);

app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});
