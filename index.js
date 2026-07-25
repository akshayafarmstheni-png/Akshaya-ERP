const express = require("express");
const axios = require("axios");

const app = express();

const CLIENT_ID = "1000.42HK7P9BMATFBTEUCTTRFN5ES9PE0K";
const CLIENT_SECRET = "40468f8ddc1ab50c0e6773435ea436bd5b4595bc50";

app.get("/", (req, res) => {
    res.send("Akshaya AI CRM Server Running...");
});

app.get("/callback", async (req, res) => {

    const code = req.query.code;

    try {

        const response = await axios.post(
            "https://accounts.zoho.in/oauth/v2/token",
            null,
            {
                params: {
                    grant_type: "authorization_code",
                    client_id: CLIENT_ID,
                    client_secret: CLIENT_SECRET,
                    redirect_uri: "http://localhost:3000/callback",
                    code: code
                }
            }
        );

        console.log(response.data);

        res.send(`
        <h2>SUCCESS</h2>
        <pre>${JSON.stringify(response.data, null, 2)}</pre>
        `);

    } catch (err) {

        console.log(err.response.data);

        res.send(`
        <h2>ERROR</h2>
        <pre>${JSON.stringify(err.response.data, null, 2)}</pre>
        `);

    }

});

app.listen(3000, () => {
    console.log("Server Started on Port 3000");
});