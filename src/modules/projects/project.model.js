const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({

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

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        default: null
    },

    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    projectNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    projectName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    category: {
        type: String,
        enum: [
            "CONSTRUCTION",
            "AGRICULTURE",
            "CRM",
            "ERP",
            "MARKETING",
            "IT",
            "OTHER"
        ],
        default: "OTHER"
    },

    status: {
        type: String,
        enum: [
            "PLANNED",
            "ACTIVE",
            "ON_HOLD",
            "COMPLETED",
            "CANCELLED"
        ],
        default: "PLANNED"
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

    progress: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },

    budget: {
        type: Number,
        default: 0
    },

    estimatedCost: {
        type: Number,
        default: 0
    },

    actualCost: {
        type: Number,
        default: 0
    },

    startDate: {
        type: Date,
        required: true
    },

    expectedEndDate: {
        type: Date,
        required: true
    },

    completedDate: {
        type: Date,
        default: null
    },

    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    }],

    documents: [{
        type: String
    }],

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

ProjectSchema.index({ projectNumber: 1 });

ProjectSchema.index({ projectName: 1 });

ProjectSchema.index({ manager: 1 });

ProjectSchema.index({ status: 1 });

ProjectSchema.index({ priority: 1 });

ProjectSchema.index({ startDate: 1 });

ProjectSchema.index({ expectedEndDate: 1 });

module.exports = mongoose.model(
    "Project",
    ProjectSchema
);