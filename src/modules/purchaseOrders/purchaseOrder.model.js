const mongoose = require("mongoose");

const PurchaseOrderItemSchema = new mongoose.Schema(
{
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    productCode: {
        type: String,
        required: true,
        trim: true
    },

    productName: {
        type: String,
        required: true,
        trim: true
    },

    hsnCode: {
        type: String,
        default: ""
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    receivedQuantity: {
        type: Number,
        default: 0
    },

    pendingQuantity: {
        type: Number,
        default: 0
    },

    unit: {
        type: String,
        default: ""
    },

    rate: {
        type: Number,
        required: true,
        min: 0
    },

    discountPercentage: {
        type: Number,
        default: 0
    },

    discountAmount: {
        type: Number,
        default: 0
    },

    taxableAmount: {
        type: Number,
        required: true
    },

    cgstAmount: {
        type: Number,
        default: 0
    },

    sgstAmount: {
        type: Number,
        default: 0
    },

    igstAmount: {
        type: Number,
        default: 0
    },

    totalTaxAmount: {
        type: Number,
        default: 0
    },

    lineTotal: {
        type: Number,
        required: true
    }

},
{
    _id: false
});

const PurchaseOrderSchema = new mongoose.Schema(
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

    vendor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vendor",
        required: true
    },

    purchaseOrderNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    purchaseOrderDate: {
        type: Date,
        default: Date.now
    },

    expectedDeliveryDate: {
        type: Date,
        default: null
    },

    items: {
        type: [PurchaseOrderItemSchema],
        required: true
    },

    totalQuantity: {
        type: Number,
        required: true
    },

    subTotal: {
        type: Number,
        required: true
    },

    discountAmount: {
        type: Number,
        default: 0
    },

    taxableAmount: {
        type: Number,
        required: true
    },

    cgstAmount: {
        type: Number,
        default: 0
    },

    sgstAmount: {
        type: Number,
        default: 0
    },

    igstAmount: {
        type: Number,
        default: 0
    },

    totalTaxAmount: {
        type: Number,
        default: 0
    },

    freightCharge: {
        type: Number,
        default: 0
    },

    roundOff: {
        type: Number,
        default: 0
    },

    grandTotal: {
        type: Number,
        required: true
    },

    orderStatus: {
        type: String,
        enum: [
            "DRAFT",
            "APPROVED",
            "PARTIALLY_RECEIVED",
            "RECEIVED",
            "CANCELLED"
        ],
        default: "DRAFT"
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

    zohoPurchaseOrderId: {
        type: String,
        default: ""
    },

    tallyVoucherId: {
        type: String,
        default: ""
    },

    remarks: {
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

PurchaseOrderSchema.index({ purchaseOrderNumber: 1 });
PurchaseOrderSchema.index({ vendor: 1 });
PurchaseOrderSchema.index({ purchaseOrderDate: -1 });
PurchaseOrderSchema.index({ orderStatus: 1 });
PurchaseOrderSchema.index({ zohoPurchaseOrderId: 1 });

module.exports = mongoose.model(
    "PurchaseOrder",
    PurchaseOrderSchema
);