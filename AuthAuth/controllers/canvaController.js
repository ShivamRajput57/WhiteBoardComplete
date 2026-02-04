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
        const { canvaName, ownerName } = req.body;
        const newCanvas = await Canvas.createCanvas(
            email,
            canvaName,
            ownerName,
        );
        res.status(201).json(newCanvas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const loadCanvasById = async function (req, res) {
    try {
        const { id } = req.params;
        const canvas = await Canvas.findById(id);
        if (!canvas) {
            return res.status(404).json({ message: "Canvas not found" });
        }
        res.status(200).json(canvas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateCanvasById = async function (req, res) {
    try {
        const { id } = req.params;

        const updatedCanvas = await Canvas.updateElements(
            id,
            req.body.elements,
        );

        if (!updatedCanvas) {
            return res.status(404).json({ message: "Canvas not found" });
        }

        res.status(200).json(updatedCanvas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteCanvasById = async function (req, res) {
    try {
        const { id } = req.params;
        const userId = req.tokenData.id;

        const deletedCanvas = await Canvas.deleteById(id, userId);

        if (!deletedCanvas) {
            return res
                .status(404)
                .json({ message: "Canvas not found or not authorized" });
        }

        res.status(200).json({ message: "Canvas deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const shareCanvasById = async function (req, res) {
    try {
        const { id } = req.params;
        const userEmail = req.tokenData.email;
        const sharedWithEmail = req.body.sharedWithEmail;
        const updatedCanvas = await Canvas.shareCanvas(
            id,
            userEmail,
            sharedWithEmail,
        );
        if (!updatedCanvas) {
            return res
                .status(404)
                .json({ message: "Canvas not found or not authorized" });
        }

        res.status(200).json(updatedCanvas);
        const io = req.app.get("io");
        io.emit("canvasShared", {
            canvasId: id,
            sharedWith: sharedWithEmail,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = {
    getCanvases,
    createCanvas,
    loadCanvasById,
    updateCanvasById,
    deleteCanvasById,
    shareCanvasById,
};
