const mongoose = require("mongoose");

const LeaveSchema = new mongoose.Schema({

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

    leaveNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    leaveType: {
        type: String,
        enum: [
            "CASUAL",
            "SICK",
            "EARNED",
            "MATERNITY",
            "PATERNITY",
            "COMPENSATORY",
            "LOSS_OF_PAY",
            "OPTIONAL_HOLIDAY",
            "WORK_FROM_HOME"
        ],
        required: true
    },

    fromDate: {
        type: Date,
        required: true
    },

    toDate: {
        type: Date,
        required: true
    },

    totalDays: {
        type: Number,
        required: true
    },

    reason: {
        type: String,
        default: ""
    },

    attachment: {
        type: String,
        default: ""
    },

    leaveStatus: {
        type: String,
        enum: [
            "DRAFT",
            "SUBMITTED",
            "CHECKED",
            "APPROVED",
            "REJECTED",
            "CANCELLED"
        ],
        default: "DRAFT"
    },

    balanceBefore: {
        type: Number,
        default: 0
    },

    balanceAfter: {
        type: Number,
        default: 0
    },

    isHalfDay: {
        type: Boolean,
        default: false
    },

    session: {
        type: String,
        enum: [
            "FULL_DAY",
            "FIRST_HALF",
            "SECOND_HALF"
        ],
        default: "FULL_DAY"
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

LeaveSchema.index({ leaveNumber: 1 });

LeaveSchema.index({
    employee: 1,
    fromDate: 1
});

LeaveSchema.index({
    leaveStatus: 1
});

LeaveSchema.index({
    leaveType: 1
});

module.exports = mongoose.model(
    "Leave",
    LeaveSchema
);