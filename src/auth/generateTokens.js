const jwt = require("./jwt");

function generateTokens(user) {

    return {

        accessToken: jwt.generateAccessToken(user),

        refreshToken: jwt.generateRefreshToken(user)

    };

}

module.exports = generateTokens;