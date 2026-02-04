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

canvasSchema.statics.findById = async function (canvasId) {
    try {
        const canvas = await this.findOne({ _id: canvasId });
        return canvas;
    } catch (error) {
        throw new Error("Error finding canvas by ID: " + error.message);
    }
};

canvasSchema.statics.updateElements = async function (canvasId, elements) {
  const updatedCanvas = await this.findByIdAndUpdate(
    canvasId,
    { $set: { elements } },
    {
      new: true,        // 🔥 return updated document
      runValidators: true
    }
  );

  if (!updatedCanvas) {
    throw new Error("Canvas not found");
  }

  return updatedCanvas;
};
canvasSchema.statics.deleteById = async function (canvasId, userId) {
  if (!mongoose.Types.ObjectId.isValid(canvasId)) {
    throw new Error("Invalid canvas ID");
  }

  const deletedCanvas = await this.findOneAndDelete({
    _id: canvasId,
    owner: userId,
  });

  if (!deletedCanvas) {
    throw new Error("Canvas not found or not authorized");
  }

  return deletedCanvas;
};

canvasSchema.statics.shareCanvas = async function (canvasId, userEmail, sharedWithEmail) {
    try {
        const canvas = await this.findById(canvasId);
        if (!canvas) {
            throw new Error("Canvas not found");
        }
        const owner = await User.findOne({ email: userEmail });
        if (!owner || !canvas.owner.equals(owner._id)) {
            throw new Error("Not authorized to share this canvas");
        }
        const sharedWithUser = await User.findOne({ email: sharedWithEmail });
        if (!sharedWithUser) {
            throw new Error("User to share with not found");
        }
        if (canvas.shared.includes(sharedWithUser._id)) {
            throw new Error("Canvas already shared with this user");
        }
        canvas.shared.push(sharedWithUser._id);
        await canvas.save();
        return canvas;
    } catch (error) {
        throw new Error("Error sharing canvas: " + error.message);
    }
};      

const Canvas = mongoose.model("Canvas", canvasSchema);

module.exports = Canvas;
