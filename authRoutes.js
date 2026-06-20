const express = require("express");
const router = express.Router();
const { 
    register, 
    login, 
    logout,
    refreshToken,
    verifyToken,
    forgotPassword,
    resetPassword,
    verifyEmail
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

// AUTHENTICATION ROUTES
router.post("/register", register);
router.post("/login", login);
router.post("/logout", authMiddleware, logout);
router.post("/refresh-token", refreshToken);
router.get("/verify", authMiddleware, verifyToken);

// PASSWORD RESET ROUTES
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/verify-email/:token", verifyEmail);

module.exports = router;