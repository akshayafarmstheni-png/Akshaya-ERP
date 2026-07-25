const jwt = require("../auth/jwt");

module.exports = (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {

            return res.status(401).json({

                success: false,

                message: "Authorization header missing"

            });

        }

        const token = authHeader.split(" ")[1];

        if (!token) {

            return res.status(401).json({

                success: false,

                message: "Access token missing"

            });

        }

        const decoded = jwt.verifyAccessToken(token);

        req.user = decoded;

        next();

    }

    catch (err) {

        return res.status(401).json({

            success: false,

            message: "Invalid or expired token"

        });

    }

};