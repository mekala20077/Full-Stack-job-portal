const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({ 
                message: "No token provided. Please login first." 
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        const user = await User.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ 
                message: "User not found. Please login again." 
            });
        }

        req.user = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        };
        
        next();
    } catch (error) {
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({ 
                message: "Invalid token. Please login again." 
            });
        }
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ 
                message: "Token expired. Please login again." 
            });
        }
        res.status(500).json({ 
            message: "Authentication error",
            error: error.message 
        });
    }
};

module.exports = authMiddleware;