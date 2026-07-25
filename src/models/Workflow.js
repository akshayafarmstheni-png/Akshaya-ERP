const mongoose = require("mongoose");
const BaseModel = require("./BaseModel");

const WorkflowSchema = new mongoose.Schema({

    module: {
        type: String,
        required: true,
        index: true
    },

    recordId: {
        type: String,
        required: true,
        index: true
    },

    status: {
        type: String,
        enum: [
            "DRAFT",
            "MAKER_APPROVED",
            "CHECKER_APPROVED",
            "APPROVED",
            "REJECTED",
            "COMPLETED"
        ],
        default: "DRAFT"
    },

    maker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    checker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    approver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    remarks: {
        type: String,
        default: ""
    },

    approvedAt: Date,

    rejectedAt: Date,

    ...BaseModel

}, {
    timestamps: true,
    versionKey: false
});

WorkflowSchema.index({
    module: 1,
    recordId: 1
});

module.exports = mongoose.model("Workflow", WorkflowSchema);