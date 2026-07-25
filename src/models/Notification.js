const mongoose = require("mongoose");
const BaseModel = require("./BaseModel");

const NotificationSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    message: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: [
            "INFO",
            "SUCCESS",
            "WARNING",
            "ERROR"
        ],
        default: "INFO"
    },

    priority: {
        type: String,
        enum: [
            "LOW",
            "MEDIUM",
            "HIGH",
            "CRITICAL"
        ],
        default: "LOW"
    },

    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    module: {
        type: String,
        default: ""
    },

    recordId: {
        type: String,
        default: ""
    },

    isRead: {
        type: Boolean,
        default: false,
        index: true
    },

    readAt: {
        type: Date,
        default: null
    },

    expiresAt: {
        type: Date,
        default: null
    },

    ...BaseModel

}, {
    timestamps: true,
    versionKey: false
});

NotificationSchema.index({ recipient: 1 });
NotificationSchema.index({ isRead: 1 });
NotificationSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Notification", NotificationSchema);