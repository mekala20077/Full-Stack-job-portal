const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
        try {
            // Check if user exists in request (set by authMiddleware)
            if (!req.user) {
                return res.status(401).json({ 
                    message: "Authentication required" 
                });
            }

            // Check if user has required role
            const userRole = req.user.role;
            
            // If allowedRoles is a string, convert to array
            const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
            
            if (!roles.includes(userRole)) {
                return res.status(403).json({ 
                    message: `Access denied. Required role: ${roles.join(" or ")}`,
                    currentRole: userRole
                });
            }

            next();
        } catch (error) {
            res.status(500).json({ 
                message: "Role verification error",
                error: error.message 
            });
        }
    };
};

module.exports = roleMiddleware;