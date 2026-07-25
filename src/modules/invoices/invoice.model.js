const mongoose = require("mongoose");

const InvoiceItemSchema = new mongoose.Schema(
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

const InvoiceSchema = new mongoose.Schema(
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

    payment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Payment",
        default: null
    },

    invoiceNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    invoiceDate: {
        type: Date,
        default: Date.now
    },

    dueDate: {
        type: Date,
        default: null
    },

    items: {
        type: [InvoiceItemSchema],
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

    invoiceStatus: {
        type: String,
        enum: [
            "DRAFT",
            "APPROVED",
            "SENT",
            "PAID",
            "CANCELLED"
        ],
        default: "DRAFT"
    },

    pdfGenerated: {
        type: Boolean,
        default: false
    },

    pdfUrl: {
        type: String,
        default: ""
    },

    zohoInvoiceId: {
        type: String,
        default: ""
    },

    tallyVoucherId: {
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

InvoiceSchema.index({ invoiceNumber: 1 });
InvoiceSchema.index({ invoiceDate: -1 });
InvoiceSchema.index({ customer: 1 });
InvoiceSchema.index({ salesOrder: 1 });
InvoiceSchema.index({ invoiceStatus: 1 });
InvoiceSchema.index({ zohoInvoiceId: 1 });
InvoiceSchema.index({ tallyVoucherId: 1 });

module.exports = mongoose.model("Invoice", InvoiceSchema);