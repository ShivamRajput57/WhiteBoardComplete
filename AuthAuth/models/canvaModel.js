const mongoose = require("mongoose");
const User = require("./userModel");

const canvasSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    ownerName: { type: String, required: true },
    canvaName: { type: String, required: true },
    shared: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    elements: [{ type: mongoose.Schema.Types.Mixed }],
    createdAt: { type: Date, default: Date.now },
});

canvasSchema.statics.getCanvasesByUser = async function (email) {
    try {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("User not found");
        }
        const canvases = await this.find({
            $or: [{ owner: user._id }, { shared: user._id }],
        });
        return canvases;
    } catch (error) {
        throw new Error("Error retrieving canvases: " + error.message);
    }
};

canvasSchema.statics.createCanvas = async function (email,canvaName,ownerName) {
    try {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("User not found");
        }
        const newCanvas = new this({
            owner: user._id,
            ownerName: ownerName,
            canvaName: canvaName,
            elements: [],
            shared: [],
            createdAt: Date.now(),
        });
        await newCanvas.save();
        return newCanvas;
    } catch (error) {
        throw new Error("Error creating canvas: " + error.message);
    }   
};


const Canvas = mongoose.model("Canvas", canvasSchema);

module.exports = Canvas;
