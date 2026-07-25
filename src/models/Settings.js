const mongoose = require("mongoose");

const SettingsSchema = new mongoose.Schema({

    companyName: String,

    address: String,

    phone: String,

    email: String,

    gstNumber: String,

    website: String,

    logo: String,

    smtp: {

        host: String,

        port: Number,

        username: String,

        password: String
    },

    openAI: {

        apiKey: String,

        model: String
    },

    whatsapp: {

        accessToken: String,

        phoneNumberId: String
    },

    google: {

        clientId: String,

        clientSecret: String
    },

    zoho: {

        clientId: String,

        clientSecret: String,

        refreshToken: String
    }

}, {
    timestamps: true,
    versionKey: false
});

module.exports = mongoose.model("Settings", SettingsSchema);