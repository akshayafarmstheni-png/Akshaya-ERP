const mongoose = require("mongoose");

const AuditLogSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    module: {
        type: String,
        required: true,
        index: true
    },

    action: {
        type: String,
        required: true
    },

    recordId: {
        type: String,
        default: ""
    },

    oldValue: {
        type: mongoose.Schema.Types.Mixed,
        default: null
    },

    newValue: {
        type: mongoose.Schema.Types.Mixed,
        default: null
    },

    ipAddress: {
        type: String,
        default: ""
    },

    userAgent: {
        type: String,
        default: ""
    },

    success: {
        type: Boolean,
        default: true
    },

    remarks: {
        type: String,
        default: ""
    }

}, {
    timestamps: true,
    versionKey: false
});

AuditLogSchema.index({ module: 1 });
AuditLogSchema.index({ action: 1 });
AuditLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model("AuditLog", AuditLogSchema);