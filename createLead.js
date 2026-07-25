const axios = require("axios");
require("dotenv").config();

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

async function createLead() {

    try {

        const token = await getAccessToken();

        const response = await axios.post(
            `${process.env.API_DOMAIN}/crm/v8/Leads`,
            {
                data: [
                    {
                        Last_Name: "Eswaran",
                        First_Name: "Kamatchi",
                        Company: "Akshaya Farms",
                        Email: "info@akshayafarms.in",
                        Phone: "9003012424",
                        Lead_Status: "Not Contacted"
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Zoho-oauthtoken ${token}`
                }
            }
        );

        console.log(JSON.stringify(response.data, null, 2));

    } catch (err) {

        console.log(err.response?.data || err.message);

    }

}

createLead();