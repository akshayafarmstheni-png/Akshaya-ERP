const mongoose = require("mongoose");

const SalesOrderItemSchema = new mongoose.Schema({

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    productCode: {
        type: String,
        required: true
    },

    productName: {
        type: String,
        required: true
    },

    hsnCode: {
        type: String,
        default: ""
    },

    gstPercentage: {
        type: Number,
        default: 0
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    unit: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Unit",
        default: null
    },

    rate: {
        type: Number,
        required: true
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
        default: 0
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
        default: 0
    }

}, { _id: false });

const SalesOrderSchema = new mongoose.Schema({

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

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Contact",
        required: true
    },

    account: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        required: true
    },

    salesPerson: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    salesOrderNumber: {
        type: String,
        required: true,
        unique: true
    },

    orderDate: {
        type: Date,
        default: Date.now
    },

    expectedDeliveryDate: {
        type: Date,
        default: null
    },

    items: [SalesOrderItemSchema],

    totalQuantity: {
        type: Number,
        default: 0
    },

    subTotal: {
        type: Number,
        default: 0
    },

    discountAmount: {
        type: Number,
        default: 0
    },

    taxableAmount: {
        type: Number,
        default: 0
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
        default: 0
    },

    approvalStatus: {
        type: String,
        enum: [
            "DRAFT",
            "MAKER_APPROVED",
            "CHECKER_APPROVED",
            "APPROVED",
            "REJECTED"
        ],
        default: "DRAFT"
    },

    orderStatus: {
        type: String,
        enum: [
            "OPEN",
            "CONFIRMED",
            "PARTIALLY_DELIVERED",
            "DELIVERED",
            "CANCELLED"
        ],
        default: "OPEN"
    },

    paymentStatus: {
        type: String,
        enum: [
            "UNPAID",
            "PARTIAL",
            "PAID"
        ],
        default: "UNPAID"
    },

    invoiceStatus: {
        type: String,
        enum: [
            "NOT_CREATED",
            "CREATED"
        ],
        default: "NOT_CREATED"
    },

    deliveryStatus: {
        type: String,
        enum: [
            "PENDING",
            "ASSIGNED",
            "OUT_FOR_DELIVERY",
            "DELIVERED"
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

    zohoSalesOrderId: {
        type: String,
        default: ""
    },

    zohoInvoiceId: {
        type: String,
        default: ""
    },

    shopifyOrderId: {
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

SalesOrderSchema.index({ salesOrderNumber: 1 });
SalesOrderSchema.index({ customer: 1 });
SalesOrderSchema.index({ account: 1 });
SalesOrderSchema.index({ salesPerson: 1 });
SalesOrderSchema.index({ approvalStatus: 1 });
SalesOrderSchema.index({ paymentStatus: 1 });
SalesOrderSchema.index({ orderStatus: 1 });
SalesOrderSchema.index({ deliveryStatus: 1 });
SalesOrderSchema.index({ zohoSalesOrderId: 1 });

module.exports = mongoose.model(
    "SalesOrder",
    SalesOrderSchema
);