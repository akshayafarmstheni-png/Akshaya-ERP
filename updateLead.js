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

// Update Lead
async function updateLead() {

    try {

        const token = await getAccessToken();

        // Replace with your Lead ID
        const leadId = "1111188000000696199";

        const response = await axios.put(
            `${process.env.API_DOMAIN}/crm/v8/Leads/${leadId}`,
            {
                data: [
                    {
                        First_Name: "Kamatchi",
                        Last_Name: "Eswaran",
                        Company: "Akshaya Farms",
                        Email: "kamatchi@akshayafarms.in",
                        Phone: "9003012424",
                        Lead_Status: "Contacted"
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Zoho-oauthtoken ${token}`
                }
            }
        );

        console.log("Lead Updated Successfully");
        console.log(JSON.stringify(response.data, null, 2));

    } catch (err) {

        console.log("Update Failed");
        console.log(err.response?.data || err.message);

    }

}

updateLead();