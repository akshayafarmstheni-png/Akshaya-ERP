const mongoose = require("mongoose");

const InventoryTransactionSchema = new mongoose.Schema(
{
    transactionType: {
        type: String,
        enum: [
            "OPENING",
            "PURCHASE",
            "PURCHASE_RETURN",
            "SALES",
            "SALES_RETURN",
            "ADJUSTMENT",
            "TRANSFER_IN",
            "TRANSFER_OUT",
            "PRODUCTION",
            "DAMAGE"
        ],
        required: true
    },

    referenceType: {
        type: String,
        default: ""
    },

    referenceId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null
    },

    quantity: {
        type: Number,
        required: true
    },

    rate: {
        type: Number,
        default: 0
    },

    amount: {
        type: Number,
        default: 0
    },

    transactionDate: {
        type: Date,
        default: Date.now
    },

    remarks: {
        type: String,
        default: ""
    }

},
{
    _id: false
});

const InventorySchema = new mongoose.Schema(
{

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

    warehouse: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Warehouse",
        default: null
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    batchNumber: {
        type: String,
        default: ""
    },

    lotNumber: {
        type: String,
        default: ""
    },

    expiryDate: {
        type: Date,
        default: null
    },

    openingStock: {
        type: Number,
        default: 0
    },

    stockIn: {
        type: Number,
        default: 0
    },

    stockOut: {
        type: Number,
        default: 0
    },

    availableStock: {
        type: Number,
        default: 0
    },

    reservedStock: {
        type: Number,
        default: 0
    },

    damagedStock: {
        type: Number,
        default: 0
    },

    minimumStock: {
        type: Number,
        default: 0
    },

    reorderLevel: {
        type: Number,
        default: 0
    },

    averageCost: {
        type: Number,
        default: 0
    },

    inventoryValue: {
        type: Number,
        default: 0
    },

    transactions: [InventoryTransactionSchema],

    lastStockUpdate: {
        type: Date,
        default: Date.now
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

InventorySchema.index({
    company: 1,
    branch: 1,
    product: 1
});

InventorySchema.index({
    warehouse: 1
});

InventorySchema.index({
    batchNumber: 1
});

InventorySchema.index({
    expiryDate: 1
});

InventorySchema.index({
    availableStock: 1
});

module.exports = mongoose.model(
    "Inventory",
    InventorySchema
);