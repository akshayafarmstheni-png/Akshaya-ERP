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

// Delete Lead
async function deleteLead() {

    try {

        const token = await getAccessToken();

        // Replace with the Lead ID you want to delete
        const leadId = "1111188000000696199";

        const response = await axios.delete(
            `${process.env.API_DOMAIN}/crm/v8/Leads/${leadId}`,
            {
                headers: {
                    Authorization: `Zoho-oauthtoken ${token}`
                }
            }
        );

        console.log("Lead Deleted Successfully");
        console.log(JSON.stringify(response.data, null, 2));

    } catch (err) {

        console.log("Delete Failed");
        console.log(err.response?.data || err.message);

    }

}

deleteLead();