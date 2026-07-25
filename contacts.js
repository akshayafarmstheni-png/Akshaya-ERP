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

// Get Contacts
async function getContacts() {
    try {

        const token = await getAccessToken();

        const response = await axios.get(
            `${process.env.API_DOMAIN}/crm/v8/Contacts`,
            {
                headers: {
                    Authorization: `Zoho-oauthtoken ${token}`
                },
                params: {
                    fields: "First_Name,Last_Name,Email,Phone,Account_Name"
                }
            }
        );

        console.log("========== CONTACTS ==========");
        console.log(JSON.stringify(response.data, null, 2));

    } catch (err) {

        console.log(err.response?.data || err.message);

    }
}

getContacts();