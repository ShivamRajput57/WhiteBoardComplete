const express = require("express");
const { authenticateUser } = require("../middleware/loginCheck");
const router = express.Router();

const {
    getCanvases,
    createCanvas,
    loadCanvasById,
    updateCanvasById,
    deleteCanvasById,
    shareCanvasById,
        
} = require("../controllers/canvaController");

console.log(" CANVA ROUTES LOADED");
router.put("/share/:id", authenticateUser, shareCanvasById);
router.get("/", authenticateUser, getCanvases);
router.post("/", authenticateUser, createCanvas);
router.get("/:id", authenticateUser, loadCanvasById);
router.put("/:id", authenticateUser, updateCanvasById);
router.delete("/:id", authenticateUser, deleteCanvasById);
module.exports = router;
