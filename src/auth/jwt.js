const jwt = require("jsonwebtoken");
const config = require("../config/auth");

function generateAccessToken(user) {

    return jwt.sign(
        {
            id: user._id,
            email: user.email,
            role: user.role
        },
        config.ACCESS_SECRET,
        {
            expiresIn: config.ACCESS_EXPIRES
        }
    );

}

function generateRefreshToken(user) {

    return jwt.sign(
        {
            id: user._id
        },
        config.REFRESH_SECRET,
        {
            expiresIn: config.REFRESH_EXPIRES
        }
    );

}

function verifyAccessToken(token) {

    return jwt.verify(
        token,
        config.ACCESS_SECRET
    );

}

function verifyRefreshToken(token) {

    return jwt.verify(
        token,
        config.REFRESH_SECRET
    );

}

module.exports = {

    generateAccessToken,

    generateRefreshToken,

    verifyAccessToken,

    verifyRefreshToken

};