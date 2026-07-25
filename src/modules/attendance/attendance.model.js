const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({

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

    attendanceNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    attendanceDate: {
        type: Date,
        required: true
    },

    shift: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Shift",
        default: null
    },

    checkIn: {
        type: Date,
        default: null
    },

    checkOut: {
        type: Date,
        default: null
    },

    breakMinutes: {
        type: Number,
        default: 0
    },

    workingMinutes: {
        type: Number,
        default: 0
    },

    overtimeMinutes: {
        type: Number,
        default: 0
    },

    lateMinutes: {
        type: Number,
        default: 0
    },

    earlyLeavingMinutes: {
        type: Number,
        default: 0
    },

    attendanceStatus: {
        type: String,
        enum: [
            "PRESENT",
            "ABSENT",
            "HALF_DAY",
            "LEAVE",
            "HOLIDAY",
            "WEEK_OFF"
        ],
        default: "PRESENT"
    },

    regularizationStatus: {
        type: String,
        enum: [
            "NOT_REQUIRED",
            "PENDING",
            "APPROVED",
            "REJECTED"
        ],
        default: "NOT_REQUIRED"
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

    gpsLatitude: {
        type: Number,
        default: null
    },

    gpsLongitude: {
        type: Number,
        default: null
    },

    deviceId: {
        type: String,
        default: ""
    },

    biometricId: {
        type: String,
        default: ""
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

AttendanceSchema.index({ attendanceNumber: 1 });

AttendanceSchema.index({ employee: 1 });

AttendanceSchema.index({ attendanceDate: 1 });

AttendanceSchema.index({ attendanceStatus: 1 });

AttendanceSchema.index({ regularizationStatus: 1 });

module.exports = mongoose.model(
    "Attendance",
    AttendanceSchema
);