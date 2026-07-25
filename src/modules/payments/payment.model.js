const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema(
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

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Contact",
        required: true
    },

    salesOrder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SalesOrder",
        required: true
    },

    paymentNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    paymentDate: {
        type: Date,
        default: Date.now
    },

    paymentMethod: {
        type: String,
        enum: [
            "CASH",
            "UPI",
            "BANK_TRANSFER",
            "CHEQUE",
            "NEFT",
            "RTGS",
            "IMPS",
            "CARD"
        ],
        required: true
    },

    paymentType: {
        type: String,
        enum: [
            "ADVANCE",
            "PARTIAL",
            "FULL"
        ],
        default: "FULL"
    },

    amount: {
        type: Number,
        required: true,
        min: 0
    },

    referenceNumber: {
        type: String,
        default: ""
    },

    bankName: {
        type: String,
        default: ""
    },

    transactionId: {
        type: String,
        default: ""
    },

    remarks: {
        type: String,
        default: ""
    },

    paymentStatus: {
        type: String,
        enum: [
            "PENDING",
            "VERIFIED",
            "APPROVED",
            "REJECTED"
        ],
        default: "PENDING"
    },

    receiptGenerated: {
        type: Boolean,
        default: false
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

    zohoPaymentId: {
        type: String,
        default: ""
    },

    tallyVoucherId: {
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

PaymentSchema.index({ paymentNumber: 1 });
PaymentSchema.index({ salesOrder: 1 });
PaymentSchema.index({ customer: 1 });
PaymentSchema.index({ paymentDate: -1 });
PaymentSchema.index({ paymentStatus: 1 });
PaymentSchema.index({ paymentMethod: 1 });
PaymentSchema.index({ zohoPaymentId: 1 });
PaymentSchema.index({ tallyVoucherId: 1 });

module.exports = mongoose.model(
    "Payment",
    PaymentSchema
);