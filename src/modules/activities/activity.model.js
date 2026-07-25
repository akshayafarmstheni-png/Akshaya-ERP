const mongoose = require("mongoose");

const ActivitySchema = new mongoose.Schema(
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

    lead: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lead",
        default: null
    },

    contact: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Contact",
        default: null
    },

    account: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        default: null
    },

    salesOrder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SalesOrder",
        default: null
    },

    activityNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    subject: {
        type: String,
        required: true,
        trim: true
    },

    activityType: {
        type: String,
        enum: [
            "CALL",
            "MEETING",
            "TASK",
            "EMAIL",
            "VISIT",
            "FOLLOW_UP",
            "DEMO",
            "OTHER"
        ],
        default: "TASK"
    },

    priority: {
        type: String,
        enum: [
            "LOW",
            "MEDIUM",
            "HIGH",
            "URGENT"
        ],
        default: "MEDIUM"
    },

    status: {
        type: String,
        enum: [
            "OPEN",
            "IN_PROGRESS",
            "COMPLETED",
            "CANCELLED",
            "OVERDUE"
        ],
        default: "OPEN"
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },

    completedDate: {
        type: Date,
        default: null
    },

    durationMinutes: {
        type: Number,
        default: 0
    },

    location: {
        type: String,
        default: ""
    },

    description: {
        type: String,
        default: ""
    },

    outcome: {
        type: String,
        default: ""
    },

    nextFollowUpDate: {
        type: Date,
        default: null
    },

    reminderSent: {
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

ActivitySchema.index({ activityNumber: 1 });

ActivitySchema.index({ activityType: 1 });

ActivitySchema.index({ status: 1 });

ActivitySchema.index({ assignedTo: 1 });

ActivitySchema.index({ dueDate: 1 });

ActivitySchema.index({ priority: 1 });

module.exports = mongoose.model(
    "Activity",
    ActivitySchema
);