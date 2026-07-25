const mongoose = require("mongoose");

const AccountSchema = new mongoose.Schema({

    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true
    },

    branch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Branch",
        required: true
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    accountNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    accountName: {
        type: String,
        required: true,
        trim: true
    },

    accountType: {
        type: String,
        enum: [
            "Customer",
            "Dealer",
            "Distributor",
            "Supplier",
            "Vendor",
            "Partner",
            "Corporate",
            "Government",
            "Other"
        ],
        default: "Customer"
    },

    industry: {
        type: String,
        default: ""
    },

    website: {
        type: String,
        default: ""
    },

    email: {
        type: String,
        lowercase: true,
        trim: true,
        default: ""
    },

    phone: {
        type: String,
        default: ""
    },

    mobile: {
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

    annualRevenue: {
        type: Number,
        default: 0
    },

    employeeCount: {
        type: Number,
        default: 0
    },

    creditLimit: {
        type: Number,
        default: 0
    },

    paymentTerms: {
        type: Number,
        default: 0
    },

    outstandingAmount: {
        type: Number,
        default: 0
    },

    totalSales: {
        type: Number,
        default: 0
    },

    billingAddress: {

        address1: String,
        address2: String,
        city: String,
        district: String,
        state: String,
        country: {
            type: String,
            default: "India"
        },
        pincode: String

    },

    shippingAddress: {

        address1: String,
        address2: String,
        city: String,
        district: String,
        state: String,
        country: {
            type: String,
            default: "India"
        },
        pincode: String

    },

    accountStatus: {
        type: String,
        enum: [
            "ACTIVE",
            "INACTIVE",
            "BLOCKED"
        ],
        default: "ACTIVE"
    },

    zohoAccountId: {
        type: String,
        default: ""
    },

    shopifyCompanyId: {
        type: String,
        default: ""
    },

    notes: {
        type: String,
        default: ""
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
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    }

},
{
    timestamps: true,
    versionKey: false
});

AccountSchema.index({ accountNumber: 1 });
AccountSchema.index({ accountName: 1 });
AccountSchema.index({ company: 1 });
AccountSchema.index({ branch: 1 });
AccountSchema.index({ owner: 1 });
AccountSchema.index({ mobile: 1 });
AccountSchema.index({ email: 1 });
AccountSchema.index({ gstNumber: 1 });
AccountSchema.index({ accountStatus: 1 });
AccountSchema.index({ zohoAccountId: 1 });

module.exports = mongoose.model(
    "Account",
    AccountSchema
);