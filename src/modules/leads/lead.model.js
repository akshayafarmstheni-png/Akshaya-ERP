const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema({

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

    leadNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    firstName: {
        type: String,
        default: ""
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

    email: {
        type: String,
        lowercase: true,
        trim: true,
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

    phone: {
        type: String,
        default: ""
    },

    website: {
        type: String,
        default: ""
    },

    leadSource: {
        type: String,
        enum: [
            "Website",
            "Facebook",
            "Instagram",
            "WhatsApp",
            "Google",
            "Referral",
            "Advertisement",
            "Walk In",
            "Phone",
            "Email",
            "Trade Show",
            "Employee",
            "Other"
        ],
        default: "Website"
    },

    leadStatus: {
        type: String,
        enum: [
            "NEW",
            "CONTACTED",
            "QUALIFIED",
            "PROPOSAL_SENT",
            "NEGOTIATION",
            "WON",
            "LOST",
            "JUNK"
        ],
        default: "NEW"
    },

    industry: {
        type: String,
        default: ""
    },

    annualRevenue: {
        type: Number,
        default: 0
    },

    employees: {
        type: Number,
        default: 0
    },

    rating: {
        type: String,
        enum: [
            "Hot",
            "Warm",
            "Cold"
        ],
        default: "Warm"
    },

    expectedRevenue: {
        type: Number,
        default: 0
    },

    probability: {
        type: Number,
        default: 0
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

    description: {
        type: String,
        default: ""
    },

    nextFollowUp: {
        type: Date,
        default: null
    },

    lastContactedAt: {
        type: Date,
        default: null
    },

    converted: {
        type: Boolean,
        default: false
    },

    convertedContact: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Contact",
        default: null
    },

    convertedAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        default: null
    },

    convertedOpportunity: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Opportunity",
        default: null
    },

    zohoLeadId: {
        type: String,
        default: ""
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

},
{
    timestamps: true,
    versionKey: false
});

LeadSchema.index({ leadNumber: 1 });
LeadSchema.index({ owner: 1 });
LeadSchema.index({ company: 1 });
LeadSchema.index({ branch: 1 });
LeadSchema.index({ mobile: 1 });
LeadSchema.index({ email: 1 });
LeadSchema.index({ leadStatus: 1 });
LeadSchema.index({ leadSource: 1 });
LeadSchema.index({ zohoLeadId: 1 });

module.exports = mongoose.model("Lead", LeadSchema);