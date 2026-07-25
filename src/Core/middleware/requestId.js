const { v4: uuid } = require("uuid");

module.exports = (req, res, next) => {

    req.requestId = uuid();

    res.setHeader("X-Request-ID", req.requestId);

    next();

};