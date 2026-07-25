const mongoose = require("mongoose");

const BatchSchema = new mongoose.Schema({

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

    batchNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true
    },

    lotNumber: {
        type: String,
        trim: true,
        uppercase: true,
        default: null
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    production: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Production",
        default: null
    },

    warehouse: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Warehouse",
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 0
    },

    availableQuantity: {
        type: Number,
        default: 0
    },

    reservedQuantity: {
        type: Number,
        default: 0
    },

    issuedQuantity: {
        type: Number,
        default: 0
    },

    returnedQuantity: {
        type: Number,
        default: 0
    },

    damagedQuantity: {
        type: Number,
        default: 0
    },

    unit: {
        type: String,
        default: "Kg"
    },

    manufacturingDate: {
        type: Date,
        required: true
    },

    expiryDate: {
        type: Date,
        default: null
    },

    bestBeforeDate: {
        type: Date,
        default: null
    },

    batchCost: {
        type: Number,
        default: 0
    },

    status: {

        type: String,

        enum: [

            "AVAILABLE",

            "RESERVED",

            "PARTIALLY_ISSUED",

            "ISSUED",

            "EXPIRED",

            "RECALLED",

            "BLOCKED"

        ],

        default: "AVAILABLE"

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

BatchSchema.index({ batchNumber: 1 });

BatchSchema.index({ lotNumber: 1 });

BatchSchema.index({ product: 1 });

BatchSchema.index({ warehouse: 1 });

BatchSchema.index({ status: 1 });

BatchSchema.index({ manufacturingDate: 1 });

BatchSchema.index({ expiryDate: 1 });

module.exports = mongoose.model(
    "Batch",
    BatchSchema
);