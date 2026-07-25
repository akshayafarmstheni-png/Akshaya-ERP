const jwt = require("./jwt");

function verify(token) {

    return jwt.verifyAccessToken(token);

}

module.exports = verify;