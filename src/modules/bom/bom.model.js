const mongoose = require("mongoose");

const BOMItemSchema = new mongoose.Schema({

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 0
    },

    unit: {
        type: String,
        required: true
    },

    wastagePercentage: {
        type: Number,
        default: 0
    },

    remarks: {
        type: String,
        default: ""
    }

}, { _id: false });

const BOMSchema = new mongoose.Schema({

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

    bomNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    bomName: {
        type: String,
        required: true,
        trim: true
    },

    finishedProduct: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    version: {
        type: Number,
        default: 1
    },

    productionType: {
        type: String,
        enum: [
            "GHEE",
            "CURD",
            "PANEER",
            "BUTTER",
            "PANCHAGAVYA",
            "JEEVAMIRTHAM",
            "FISH_AMINO_ACID",
            "VERMICOMPOST",
            "ORGANIC_MANURE",
            "OTHER"
        ],
        required: true
    },

    outputQuantity: {
        type: Number,
        required: true
    },

    outputUnit: {
        type: String,
        default: "Kg"
    },

    yieldPercentage: {
        type: Number,
        default: 100
    },

    rawMaterials: [BOMItemSchema],

    status: {
        type: String,
        enum: [
            "DRAFT",
            "ACTIVE",
            "INACTIVE",
            "OBSOLETE"
        ],
        default: "DRAFT"
    },

    effectiveFrom: {
        type: Date,
        default: Date.now
    },

    effectiveTo: {
        type: Date,
        default: null
    },

    approvalStatus: {
        type: String,
        enum: [
            "PENDING",
            "APPROVED",
            "REJECTED"
        ],
        default: "PENDING"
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

    remarks: {
        type: String,
        default: ""
    },

    isDeleted: {
        type: Boolean,
        default: false
    },

    deletedAt: Date,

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

BOMSchema.index({ bomNumber: 1 });

BOMSchema.index({ finishedProduct: 1 });

BOMSchema.index({ productionType: 1 });

BOMSchema.index({ status: 1 });

module.exports = mongoose.model(
    "BOM",
    BOMSchema
);