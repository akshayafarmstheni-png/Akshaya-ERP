const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema({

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

    account: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        default: null
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    contactNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    title: {
        type: String,
        enum: [
            "Mr.",
            "Mrs.",
            "Ms.",
            "Dr.",
            "Prof."
        ],
        default: "Mr."
    },

    firstName: {
        type: String,
        required: true,
        trim: true
    },

    lastName: {
        type: String,
        default: ""
    },

    fullName: {
        type: String,
        default: ""
    },

    companyName: {
        type: String,
        default: ""
    },

    designation: {
        type: String,
        default: ""
    },

    department: {
        type: String,
        default: ""
    },

    email: {
        type: String,
        lowercase: true,
        trim: true,
        default: ""
    },

    secondaryEmail: {
        type: String,
        default: ""
    },

    mobile: {
        type: String,
        required: true
    },

    alternateMobile: {
        type: String,
        default: ""
    },

    whatsappNumber: {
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

    dateOfBirth: {
        type: Date,
        default: null
    },

    anniversaryDate: {
        type: Date,
        default: null
    },

    leadSource: {
        type: String,
        default: ""
    },

    customerType: {
        type: String,
        enum: [
            "Lead",
            "Customer",
            "Dealer",
            "Distributor",
            "Vendor",
            "Partner"
        ],
        default: "Customer"
    },

    customerStatus: {
        type: String,
        enum: [
            "ACTIVE",
            "INACTIVE",
            "BLOCKED"
        ],
        default: "ACTIVE"
    },

    gstNumber: {
        type: String,
        default: ""
    },

    panNumber: {
        type: String,
        default: ""
    },

    aadhaarNumber: {
        type: String,
        default: ""
    },

    addressLine1: {
        type: String,
        default: ""
    },

    addressLine2: {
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

    latitude: {
        type: Number,
        default: null
    },

    longitude: {
        type: Number,
        default: null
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

    notes: {
        type: String,
        default: ""
    },

    zohoContactId: {
        type: String,
        default: ""
    },

    shopifyCustomerId: {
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

ContactSchema.index({ contactNumber: 1 });
ContactSchema.index({ company: 1 });
ContactSchema.index({ branch: 1 });
ContactSchema.index({ owner: 1 });
ContactSchema.index({ mobile: 1 });
ContactSchema.index({ email: 1 });
ContactSchema.index({ companyName: 1 });
ContactSchema.index({ customerStatus: 1 });
ContactSchema.index({ zohoContactId: 1 });
ContactSchema.index({ shopifyCustomerId: 1 });

module.exports = mongoose.model(
    "Contact",
    ContactSchema
);