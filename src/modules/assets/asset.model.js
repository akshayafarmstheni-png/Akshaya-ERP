const mongoose = require("mongoose");

const AssetSchema = new mongoose.Schema({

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

    assetNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    assetName: {
        type: String,
        required: true,
        trim: true
    },

    assetCategory: {
        type: String,
        enum: [
            "LAPTOP",
            "DESKTOP",
            "MONITOR",
            "MOBILE",
            "TABLET",
            "PRINTER",
            "SCANNER",
            "VEHICLE",
            "FURNITURE",
            "NETWORK",
            "SERVER",
            "OTHER"
        ],
        required: true
    },

    brand: {
        type: String,
        default: ""
    },

    model: {
        type: String,
        default: ""
    },

    serialNumber: {
        type: String,
        default: ""
    },

    qrCode: {
        type: String,
        default: ""
    },

    barcode: {
        type: String,
        default: ""
    },

    purchaseDate: {
        type: Date,
        default: null
    },

    purchaseCost: {
        type: Number,
        default: 0
    },

    supplier: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vendor",
        default: null
    },

    warrantyStart: {
        type: Date,
        default: null
    },

    warrantyEnd: {
        type: Date,
        default: null
    },

    depreciationRate: {
        type: Number,
        default: 0
    },

    currentValue: {
        type: Number,
        default: 0
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    assignedDate: {
        type: Date,
        default: null
    },

    returnDate: {
        type: Date,
        default: null
    },

    assetStatus: {
        type: String,
        enum: [
            "AVAILABLE",
            "ASSIGNED",
            "UNDER_MAINTENANCE",
            "LOST",
            "DAMAGED",
            "DISPOSED"
        ],
        default: "AVAILABLE"
    },

    maintenanceDueDate: {
        type: Date,
        default: null
    },

    location: {
        type: String,
        default: ""
    },

    remarks: {
        type: String,
        default: ""
    },

    maker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    checker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    approver: {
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

}, {

    timestamps: true,

    versionKey: false

});

AssetSchema.index({ assetNumber: 1 });

AssetSchema.index({ serialNumber: 1 });

AssetSchema.index({ assetStatus: 1 });

AssetSchema.index({ assignedTo: 1 });

AssetSchema.index({ assetCategory: 1 });

module.exports = mongoose.model(
    "Asset",
    AssetSchema
);