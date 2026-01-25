const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

userSchema.methods.comparePassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

//registerUser

userSchema.statics.register = async function (name, email, password) {
    try {
        // Validation
        if (!name || !email || !password) {
            throw new Error("All fields are required");
        }

        // Check if user already exists
        const existingUser = await this.findOne({ email });
        if (existingUser) {
            throw new Error("Email already registered");
        }

        const user = new this({
            name,
            email,
            password,
        });
        const newUser = await user.save();

        console.log("user register done");
        return newUser;
    } catch (error) {
        throw new Error("Error registering user: " + error.message);
    }
};

userSchema.statics.getAllUsers = async function () {
    try {
        const AllUser = await this.find();
        return AllUser;
    } catch (error) {
        throw new Error("error in getting all user" + error.message);
    }
};

userSchema.statics.login = async function (email, password) {
    try {
        if (!email || !password) {
            throw new Error("All fields are required");
        }
        const user = await this.findOne({ email });
        if (!user) {
            throw new Error("Invalid email or password");
        }
        const isMatch = await user.comparePassword(password);
        //genarate token

        if (!isMatch) {
            throw new Error("Invalid email or password");
        }
        const token = jwt.sign(
            { id: user._id, email: user.email, name: user.name },
            process.env.SECRET_KEY,
            { expiresIn: "1h" },
        );

        return {
            token,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
            },
        };
    } catch (error) {
        throw new Error("Error logging in: " + error.message);
    }
};

const User = mongoose.model("User", userSchema);
module.exports = User;
