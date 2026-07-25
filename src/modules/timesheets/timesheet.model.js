const mongoose = require("mongoose");

const TimesheetSchema = new mongoose.Schema({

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

    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        default: null
    },

    task: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task",
        default: null
    },

    activity: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Activity",
        default: null
    },

    timesheetNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    workDate: {
        type: Date,
        required: true
    },

    checkIn: {
        type: Date,
        default: null
    },

    checkOut: {
        type: Date,
        default: null
    },

    breakHours: {
        type: Number,
        default: 0
    },

    totalHours: {
        type: Number,
        default: 0
    },

    overtimeHours: {
        type: Number,
        default: 0
    },

    billableHours: {
        type: Number,
        default: 0
    },

    workDescription: {
        type: String,
        default: ""
    },

    productivity: {
        type: Number,
        min: 0,
        max: 100,
        default: 100
    },

    status: {
        type: String,
        enum: [
            "DRAFT",
            "SUBMITTED",
            "CHECKED",
            "APPROVED",
            "REJECTED"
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

    submittedAt: {
        type: Date,
        default: null
    },

    approvedAt: {
        type: Date,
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

TimesheetSchema.index({ timesheetNumber: 1 });

TimesheetSchema.index({ employee: 1 });

TimesheetSchema.index({ project: 1 });

TimesheetSchema.index({ task: 1 });

TimesheetSchema.index({ workDate: 1 });

TimesheetSchema.index({ status: 1 });

module.exports = mongoose.model(
    "Timesheet",
    TimesheetSchema
);