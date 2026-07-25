const mongoose = require("mongoose");

const BranchSchema = new mongoose.Schema({

    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true
    },

    branchCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    branchName: {
        type: String,
        required: true,
        trim: true
    },

    gstNumber: {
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

    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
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

BranchSchema.index({company:1});
BranchSchema.index({branchCode:1});
BranchSchema.index({branchName:1});
BranchSchema.index({status:1});

module.exports = mongoose.model("Branch",BranchSchema);