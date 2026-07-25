const mongoose = require("mongoose");

const MaterialRequirementSchema = new mongoose.Schema({

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    requiredQuantity: {
        type: Number,
        required: true
    },

    availableQuantity: {
        type: Number,
        default: 0
    },

    reservedQuantity: {
        type: Number,
        default: 0
    },

    shortageQuantity: {
        type: Number,
        default: 0
    },

    purchaseRequired: {
        type: Boolean,
        default: false
    },

    purchaseQuantity: {
        type: Number,
        default: 0
    },

    unit: {
        type: String,
        required: true
    }

}, { _id: false });

const MRPSchema = new mongoose.Schema({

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

    mrpNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    production: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Production",
        required: true
    },

    bom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "BOM",
        required: true
    },

    finishedProduct: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    plannedProductionQuantity: {
        type: Number,
        required: true
    },

    materials: [
        MaterialRequirementSchema
    ],

    totalItems: {
        type: Number,
        default: 0
    },

    totalShortageItems: {
        type: Number,
        default: 0
    },

    status: {

        type: String,

        enum: [

            "PLANNED",

            "CALCULATED",

            "RESERVED",

            "PURCHASE_REQUEST_CREATED",

            "COMPLETED",

            "CANCELLED"

        ],

        default: "PLANNED"

    },

    calculationDate: {

        type: Date,

        default: Date.now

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

MRPSchema.index({ mrpNumber: 1 });

MRPSchema.index({ production: 1 });

MRPSchema.index({ finishedProduct: 1 });

MRPSchema.index({ status: 1 });

module.exports = mongoose.model(
    "MRP",
    MRPSchema
);
