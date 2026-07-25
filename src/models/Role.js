const mongoose = require("mongoose");
const BaseModel = require("./BaseModel");

const RoleSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true
    },

    displayName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    priority: {
        type: Number,
        default: 100
    },

    permissions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Permission"
    }],

    ...BaseModel

}, {
    timestamps: true,
    versionKey: false
});

RoleSchema.index({ name: 1 });

module.exports = mongoose.model("Role", RoleSchema);