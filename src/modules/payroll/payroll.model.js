const mongoose = require("mongoose");

const PayrollSchema = new mongoose.Schema({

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

    payrollNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    payrollMonth: {
        type: Number,
        required: true,
        min: 1,
        max: 12
    },

    payrollYear: {
        type: Number,
        required: true
    },

    salaryStructure: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SalaryStructure",
        default: null
    },

    basicSalary: {
        type: Number,
        default: 0
    },

    hra: {
        type: Number,
        default: 0
    },

    da: {
        type: Number,
        default: 0
    },

    conveyance: {
        type: Number,
        default: 0
    },

    medicalAllowance: {
        type: Number,
        default: 0
    },

    specialAllowance: {
        type: Number,
        default: 0
    },

    incentive: {
        type: Number,
        default: 0
    },

    bonus: {
        type: Number,
        default: 0
    },

    overtimeAmount: {
        type: Number,
        default: 0
    },

    grossSalary: {
        type: Number,
        default: 0
    },

    pf: {
        type: Number,
        default: 0
    },

    esi: {
        type: Number,
        default: 0
    },

    professionalTax: {
        type: Number,
        default: 0
    },

    tds: {
        type: Number,
        default: 0
    },

    loanDeduction: {
        type: Number,
        default: 0
    },

    advanceDeduction: {
        type: Number,
        default: 0
    },

    otherDeduction: {
        type: Number,
        default: 0
    },

    totalDeduction: {
        type: Number,
        default: 0
    },

    netSalary: {
        type: Number,
        default: 0
    },

    payableDays: {
        type: Number,
        default: 0
    },

    presentDays: {
        type: Number,
        default: 0
    },

    leaveDays: {
        type: Number,
        default: 0
    },

    absentDays: {
        type: Number,
        default: 0
    },

    overtimeHours: {
        type: Number,
        default: 0
    },

    paymentStatus: {
        type: String,
        enum: [
            "DRAFT",
            "GENERATED",
            "APPROVED",
            "PAID",
            "CANCELLED"
        ],
        default: "DRAFT"
    },

    paymentDate: {
        type: Date,
        default: null
    },

    paymentMode: {
        type: String,
        enum: [
            "BANK_TRANSFER",
            "CASH",
            "CHEQUE",
            "UPI"
        ],
        default: "BANK_TRANSFER"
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

}, {
    timestamps: true,
    versionKey: false
});

PayrollSchema.index({ payrollNumber: 1 });

PayrollSchema.index({
    employee: 1,
    payrollMonth: 1,
    payrollYear: 1
});

PayrollSchema.index({ paymentStatus: 1 });

module.exports = mongoose.model(
    "Payroll",
    PayrollSchema
);