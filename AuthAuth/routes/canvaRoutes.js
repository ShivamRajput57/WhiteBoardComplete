const express = require("express");
const { authenticateUser } = require("../middleware/loginCheck");
const router = express.Router();

const {
    getCanvases,
    createCanvas,
    loadCanvasById,
} = require("../controllers/canvaController");

console.log("✅ CANVA ROUTES LOADED");
router.get("/", authenticateUser, getCanvases);
router.post("/", authenticateUser, createCanvas);
router.get("/:id", authenticateUser, loadCanvasById);

module.exports = router;
