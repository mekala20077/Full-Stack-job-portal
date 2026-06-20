const { body, validationResult } = require("express-validator");

// Validation rules
const validateRegister = [
    body("name")
        .trim()
        .notEmpty().withMessage("Name is required")
        .isLength({ min: 2, max: 50 }).withMessage("Name must be between 2 and 50 characters"),
    
    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please provide a valid email")
        .normalizeEmail(),
    
    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
        .matches(/\d/).withMessage("Password must contain at least one number"),
    
    body("role")
        .optional()
        .isIn(["user", "recruiter", "admin"]).withMessage("Invalid role")
];

const validateLogin = [
    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please provide a valid email"),
    
    body("password")
        .notEmpty().withMessage("Password is required")
];

const validateJobApplication = [
    body("title")
        .trim()
        .notEmpty().withMessage("Job title is required")
        .isLength({ min: 2, max: 100 }).withMessage("Title must be between 2 and 100 characters"),
    
    body("company")
        .trim()
        .notEmpty().withMessage("Company name is required")
        .isLength({ min: 2, max: 100 }).withMessage("Company name must be between 2 and 100 characters"),
    
    body("location")
        .optional()
        .trim()
        .isLength({ max: 100 }).withMessage("Location must be less than 100 characters"),
    
    body("description")
        .optional()
        .trim()
        .isLength({ max: 1000 }).withMessage("Description must be less than 1000 characters")
];

// Validation result handler
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: "Validation failed",
            errors: errors.array().map(err => ({
                field: err.param,
                message: err.msg
            }))
        });
    }
    next();
};

module.exports = {
    validateRegister,
    validateLogin,
    validateJobApplication,
    handleValidationErrors
};