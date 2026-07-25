const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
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

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
        default: null
    },

    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    activity: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Activity",
        default: null
    },

    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        default: null
    },

    taskNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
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
            "PENDING",
            "IN_PROGRESS",
            "ON_HOLD",
            "COMPLETED",
            "CANCELLED",
            "OVERDUE"
        ],
        default: "PENDING"
    },

    progress: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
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

    estimatedHours: {
        type: Number,
        default: 0
    },

    actualHours: {
        type: Number,
        default: 0
    },

    recurring: {
        type: Boolean,
        default: false
    },

    recurringType: {
        type: String,
        enum: [
            "DAILY",
            "WEEKLY",
            "MONTHLY",
            "YEARLY"
        ],
        default: null
    },

    remarks: {
        type: String,
        default: ""
    },

    attachments: [{
        type: String
    }],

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

TaskSchema.index({ taskNumber: 1 });

TaskSchema.index({ assignedTo: 1 });

TaskSchema.index({ assignedBy: 1 });

TaskSchema.index({ status: 1 });

TaskSchema.index({ priority: 1 });

TaskSchema.index({ dueDate: 1 });

module.exports = mongoose.model(
    "Task",
    TaskSchema
);