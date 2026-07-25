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

async function createContact() {

    try {

        const token = await getAccessToken();

        const response = await axios.post(
            `${process.env.API_DOMAIN}/crm/v8/Contacts`,
            {
                data: [
                    {
                        First_Name: "Kamatchi",
                        Last_Name: "Eswaran",
                        Email: "kamatchi@akshayafarms.in",
                        Phone: "9003012424"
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

createContact();