const mongoose = require("mongoose");

const DeliverySchema = new mongoose.Schema(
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
        required: true
    },

    salesOrder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SalesOrder",
        required: true
    },

    invoice: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Invoice",
        default: null
    },

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        required: true
    },

    deliveryNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    deliveryDate: {
        type: Date,
        required: true
    },

    deliveryBoy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    vehicleNumber: {
        type: String,
        default: ""
    },

    routeName: {
        type: String,
        default: ""
    },

    deliveryAddress: {
        type: String,
        required: true
    },

    contactPerson: {
        type: String,
        default: ""
    },

    mobile: {
        type: String,
        default: ""
    },

    gpsLatitude: {
        type: Number,
        default: null
    },

    gpsLongitude: {
        type: Number,
        default: null
    },

    distanceKm: {
        type: Number,
        default: 0
    },

    estimatedArrival: {
        type: Date,
        default: null
    },

    actualArrival: {
        type: Date,
        default: null
    },

    dispatchTime: {
        type: Date,
        default: null
    },

    deliveredTime: {
        type: Date,
        default: null
    },

    status: {
        type: String,
        enum: [
            "PENDING",
            "ASSIGNED",
            "PICKED",
            "OUT_FOR_DELIVERY",
            "DELIVERED",
            "FAILED",
            "RETURNED",
            "CANCELLED"
        ],
        default: "PENDING"
    },

    deliveryProofImage: {
        type: String,
        default: ""
    },

    customerSignature: {
        type: String,
        default: ""
    },

    otpVerified: {
        type: Boolean,
        default: false
    },

    customerRemarks: {
        type: String,
        default: ""
    },

    internalRemarks: {
        type: String,
        default: ""
    },

    whatsappNotificationSent: {
        type: Boolean,
        default: false
    },

    smsNotificationSent: {
        type: Boolean,
        default: false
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

DeliverySchema.index({ deliveryNumber: 1 });

DeliverySchema.index({ status: 1 });

DeliverySchema.index({ deliveryDate: 1 });

DeliverySchema.index({ deliveryBoy: 1 });

DeliverySchema.index({ customer: 1 });

DeliverySchema.index({ salesOrder: 1 });

module.exports = mongoose.model(
    "Delivery",
    DeliverySchema
);