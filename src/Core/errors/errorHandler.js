const logger = require("../logger/logger");

module.exports = (err, req, res, next) => {

    logger.error(err);

    return res.status(err.statusCode || 500).json({

        success: false,

        message: err.message || "Internal Server Error",

        errors: err.errors || []

    });

};