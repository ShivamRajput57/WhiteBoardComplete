require("dotenv").config();
const mongoURI = process.env.MONGODB_URI;
const Port = process.env.PORT || 8082;
const Canvas = require("./models/canvaModel");
const express = require("express");
const cors = require("cors");
const http = require("http"); // ✅ NEW
const { Server } = require("socket.io"); // ✅ NEW
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL,
].filter(Boolean);

const app = express();
const server = http.createServer(app); // ✅ NEW
const io = new Server(server, {
    // ✅ NEW
    cors: {
        origin: (origin, callback) => {
            if (!origin) return callback(null, true);
            if (
                allowedOrigins.includes(origin) ||
                /https:\/\/.*\.vercel\.app$/.test(origin)
            ) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by Socket.IO CORS"));
        },
        methods: ["GET", "POST", "PUT", "DELETE"],
    },
});

// ----------- MIDDLEWARE -----------
app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin) return callback(null, true);
            if (
                allowedOrigins.includes(origin) ||
                /https:\/\/.*\.vercel\.app$/.test(origin)
            ) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
    }),
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// ----------- DATABASE -----------
const connectToDatabase = require("./db/db");
connectToDatabase()
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));

// ----------- SOCKET.IO CONNECTION -----------
io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);

    // User opens a canvas → join its room
    socket.on("joinCanvasRoom", (canvasId) => {
        socket.join(canvasId);
        console.log(`User ${socket.id} joined room: ${canvasId}`);
    });

    // User leaves canvas → leave room
    socket.on("leaveCanvasRoom", (canvasId) => {
        socket.leave(canvasId);
        console.log(`User ${socket.id} left room: ${canvasId}`);
    });

    // 🔥 REAL-TIME + AUTOSAVE (FULL BOARD VERSION)
    socket.on("boardChange", async ({ canvasId, elements, timestamp }) => {
        try {
            // 1️⃣ Send update to OTHER users in same canvas
            socket.to(canvasId).emit("boardSync", {
                canvasId,
                elements,
                timestamp,
            });

            // 2️⃣ AUTOSAVE TO DATABASE (overwrite latest board)
            await Canvas.findByIdAndUpdate(
                canvasId,
                { elements }, // save full board
                { new: true },
            );

            console.log(`💾 Autosaved canvas: ${canvasId}`);
        } catch (err) {
            console.error("❌ Error saving board:", err);
        }
    });

    socket.on("disconnect", () => {
        console.log("🔴 User disconnected:", socket.id);
    });
});

// Make io available to routes
app.set("io", io); // 🔥 IMPORTANT LINE

// ----------- ROUTES -----------
const userRoutes = require("./routes/userRoute");
const canvaRoutes = require("./routes/canvaRoutes");

app.use("/canvases", canvaRoutes);
app.use("/", userRoutes);

console.log("✅ SERVER.JS RUNNING");

// ----------- START SERVER -----------
server.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});
