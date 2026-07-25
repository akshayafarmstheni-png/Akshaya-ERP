const jwt = require("jsonwebtoken");
const User = require("../modules/users/user.model");

/**
 * ============================================================
 * Authenticate User Middleware
 * ============================================================
 */
const authenticate = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {

            return res.status(401).json({
                success: false,
                message: "Authorization token is required."
            });

        }

        if (!authHeader.startsWith("Bearer ")) {

            return res.status(401).json({
                success: false,
                message: "Invalid authorization format."
            });

        }

        const token = authHeader.split(" ")[1];

        if (!token) {

            return res.status(401).json({
                success: false,
                message: "Access token not found."
            });

        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findOne({

            _id: decoded.id,

            isDeleted: false,

            status: "ACTIVE"

        }).select("-password -refreshToken");

        if (!user) {

            return res.status(401).json({
                success: false,
                message: "User not found."
            });

        }

        req.user = user;

        next();

    }

    catch (error) {

        if (error.name === "TokenExpiredError") {

            return res.status(401).json({
                success: false,
                message: "Access token expired."
            });

        }

        if (error.name === "JsonWebTokenError") {

            return res.status(401).json({
                success: false,
                message: "Invalid access token."
            });

        }

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

/**
 * ============================================================
 * Role Authorization Middleware
 * ============================================================
 */
const authorize = (...roles) => {

    return (req, res, next) => {

        if (!req.user) {

            return res.status(401).json({
                success: false,
                message: "Authentication required."
            });

        }

        if (!roles.includes(req.user.role)) {

            return res.status(403).json({

                success: false,

                message: "Access denied."

            });

        }

        next();

    };

};

/**
 * ============================================================
 * Optional Authentication
 * ============================================================
 */
const optionalAuth = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {

            req.user = null;

            return next();

        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findOne({

            _id: decoded.id,

            isDeleted: false,

            status: "ACTIVE"

        }).select("-password -refreshToken");

        req.user = user || null;

        next();

    }

    catch {

        req.user = null;

        next();

    }

};

module.exports = {

    authenticate,

    authorize,

    optionalAuth

};