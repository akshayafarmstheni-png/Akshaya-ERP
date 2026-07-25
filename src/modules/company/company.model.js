const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema({

    companyCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    companyName: {
        type: String,
        required: true,
        trim: true
    },

    legalName: {
        type: String,
        default: ""
    },

    gstNumber: {
        type: String,
        default: ""
    },

    panNumber: {
        type: String,
        default: ""
    },

    cinNumber: {
        type: String,
        default: ""
    },

    email: {
        type: String,
        default: ""
    },

    mobile: {
        type: String,
        default: ""
    },

    phone: {
        type: String,
        default: ""
    },

    website: {
        type: String,
        default: ""
    },

    address1: {
        type: String,
        default: ""
    },

    address2: {
        type: String,
        default: ""
    },

    city: {
        type: String,
        default: ""
    },

    district: {
        type: String,
        default: ""
    },

    state: {
        type: String,
        default: ""
    },

    country: {
        type: String,
        default: "India"
    },

    pincode: {
        type: String,
        default: ""
    },

    logo: {
        type: String,
        default: ""
    },

    financialYearStart: {
        type: Date
    },

    financialYearEnd: {
        type: Date
    },

    currency: {
        type: String,
        default: "INR"
    },

    timezone: {
        type: String,
        default: "Asia/Kolkata"
    },

    status: {
        type: String,
        enum: ["ACTIVE","INACTIVE"],
        default: "ACTIVE"
    },

    isDeleted: {
        type: Boolean,
        default: false
    },

    deletedAt: {
        type: Date,
        default: null
    },

    deletedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    }

},{
    timestamps:true,
    versionKey:false
});

CompanySchema.index({companyCode:1});
CompanySchema.index({companyName:1});
CompanySchema.index({gstNumber:1});

module.exports = mongoose.model("Company",CompanySchema);