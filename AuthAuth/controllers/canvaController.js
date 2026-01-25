const Canvas = require("../models/canvaModel");


const getCanvases = async function (req, res) {
    try {
        const { email } = req.tokenData;
        const canvases = await Canvas.getCanvasesByUser(email);
        res.status(200).json(canvases);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createCanvas = async function (req, res) {
    try {
        const { email } = req.tokenData;
        const { canvaName , ownerName } = req.body;
        const newCanvas = await Canvas.createCanvas(email, canvaName, ownerName);
        res.status(201).json(newCanvas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getCanvases, createCanvas };