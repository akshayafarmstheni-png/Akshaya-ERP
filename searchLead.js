const axios = require("axios");
require("dotenv").config();

// Get Access Token
async function getAccessToken() {

    const response = await axios.post(
        "https://accounts.zoho.in/oauth/v2/token",
        null,
        {
            params: {
                refresh_token: process.env.REFRESH_TOKEN,
                client_id: process.env.CLIENT_ID,
                client_secret: process.env.CLIENT_SECRET,
                grant_type: "refresh_token"
            }
        }
    );

    return response.data.access_token;
}

// Search Lead
async function searchLead() {

    try {

        const token = await getAccessToken();

        // Change this value
        const phone = "9003012424";

        const response = await axios.get(
            `${process.env.API_DOMAIN}/crm/v8/Leads/search`,
            {
                headers: {
                    Authorization: `Zoho-oauthtoken ${token}`
                },
                params: {
                    phone: phone
                }
            }
        );

        console.log("========= SEARCH RESULT =========");
        console.log(JSON.stringify(response.data, null, 2));

    } catch (err) {

        console.log("========= ERROR =========");
        console.log(err.response?.data || err.message);

    }

}

searchLead();