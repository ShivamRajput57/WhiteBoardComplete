const User = require("../models/userModel");
const homePage = (req, res) => {
    // req.user is set by authenticateUser middleware
    res.status(200).json({
        message: "Welcome to Home Page",
        user: {
            id: req.user.id,
            email: req.user.email,
            name: req.user.name,
        },
    });
};

const registerUser = async function (req, res) {
    console.log("✅ REGISTER CONTROLLER HIT");
    try {
        const { name, email, password } = req.body;

        console.log("sending");
        const neweUser = await User.register(name, email, password);
        console.log("sended");
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUser = async function (req, res) {
    try {
        const allUser = await User.getAllUsers();
        res.status(200).json(allUser);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const loginUser = async function (req, res) {
    console.log("✅ LOGIN CONTROLLER HIT");
    try {
        const { email, password } = req.body;
        const { token, user } = await User.login(email, password);
        res.status(200).json({
            message: "Login successful",
            token,
            user,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { homePage, registerUser, getUser, loginUser };
