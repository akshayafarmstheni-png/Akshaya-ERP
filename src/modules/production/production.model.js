const mongoose = require("mongoose");

const ProductionSchema = new mongoose.Schema({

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

    productionNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    batchNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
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

    finishedProduct: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    billOfMaterial: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "BOM",
        default: null
    },

    plannedQuantity: {
        type: Number,
        required: true
    },

    actualQuantity: {
        type: Number,
        default: 0
    },

    unit: {
        type: String,
        default: "Kg"
    },

    rawMaterials: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product"
        },
        quantity: Number,
        unit: String
    }],

    startTime: Date,

    endTime: Date,

    productionStatus: {
        type: String,
        enum: [
            "PLANNED",
            "IN_PROGRESS",
            "COMPLETED",
            "QC_PENDING",
            "QC_APPROVED",
            "REJECTED",
            "CANCELLED"
        ],
        default: "PLANNED"
    },

    wastageQuantity: {
        type: Number,
        default: 0
    },

    remarks: {
        type: String,
        default: ""
    },

    qcStatus: {
        type: String,
        enum: [
            "PENDING",
            "APPROVED",
            "REJECTED"
        ],
        default: "PENDING"
    },

    approvedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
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

ProductionSchema.index({ productionNumber: 1 });
ProductionSchema.index({ batchNumber: 1 });
ProductionSchema.index({ productionStatus: 1 });
ProductionSchema.index({ productionType: 1 });

module.exports = mongoose.model(
    "Production",
    ProductionSchema
);