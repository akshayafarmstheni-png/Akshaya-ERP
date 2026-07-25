const mongoose = require("mongoose");

const DepartmentSchema = new mongoose.Schema({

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

    departmentCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    departmentName: {
        type: String,
        required: true,
        trim: true
    },

    shortName: {
        type: String,
        default: ""
    },

    hod: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    email: {
        type: String,
        default: ""
    },

    phone: {
        type: String,
        default: ""
    },

    description: {
        type: String,
        default: ""
    },

    sortOrder: {
        type: Number,
        default: 1
    },

    status: {
        type: String,
        enum: [
            "ACTIVE",
            "INACTIVE"
        ],
        default: "ACTIVE"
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
    }

},
{
    timestamps: true,
    versionKey: false
});

DepartmentSchema.index({ company:1 });
DepartmentSchema.index({ branch:1 });
DepartmentSchema.index({ departmentCode:1 });
DepartmentSchema.index({ departmentName:1 });

module.exports = mongoose.model(
    "Department",
    DepartmentSchema
);