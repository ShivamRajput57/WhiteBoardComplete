const express = require("express");
const { validateUser, validateLogin } = require("../middleware/validation");
const { authenticateUser } = require("../middleware/loginCheck");
const router = express.Router();
const {
    homePage,
    registerUser,
    getUser,
    loginUser,
} = require("../controllers/userController");
console.log("✅ USER ROUTES LOADED");
router.get("/home", authenticateUser, homePage);
router.post("/register", validateUser, registerUser);
router.get("/users", getUser);
router.post("/login", validateLogin, loginUser);

module.exports = router;
