const axios = require("axios");
require("dotenv").config();

// Get Access Token using Refresh Token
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

// Get Leads from Zoho CRM
async function getLeads() {

    try {

        const token = await getAccessToken();

        console.log("API_DOMAIN =", process.env.API_DOMAIN);
        console.log("Access Token =", token);

        const response = await axios.get(
            `${process.env.API_DOMAIN}/crm/v8/Leads`,
            {
                headers: {
                    Authorization: `Zoho-oauthtoken ${token}`
                },
                params: {
                    fields: "Last_Name,First_Name,Company,Email,Phone,Lead_Status"
                }
            }
        );

        console.log("========== LEADS ==========");
        console.log(JSON.stringify(response.data, null, 2));

    } catch (err) {

        console.log("========== ERROR ==========");

        if (err.response) {
            console.log(JSON.stringify(err.response.data, null, 2));
        } else {
            console.log(err.message);
        }

    }

}

getLeads();