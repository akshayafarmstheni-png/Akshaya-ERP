const axios = require("axios");
const { getAccessToken } = require("../config/zoho");

async function request(method, moduleName, options = {}) {

    const token = await getAccessToken();

    const config = {
        method,
        url: `${process.env.API_DOMAIN}/crm/v8/${moduleName}${options.path || ""}`,
        headers: {
            Authorization: `Zoho-oauthtoken ${token}`
        }
    };

    if (options.params)
        config.params = options.params;

    if (options.data)
        config.data = options.data;

    const response = await axios(config);

    return response.data;
}

module.exports = {
    request
};