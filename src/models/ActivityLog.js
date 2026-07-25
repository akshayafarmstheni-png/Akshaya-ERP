const mongoose = require("mongoose");

const ActivityLogSchema = new mongoose.Schema({

    user: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User"
    },

    module: String,

    action: String,

    description: String,

    ipAddress: String,

    browser: String,

    device: String,

    location: String

}, {
    timestamps: true,
    versionKey: false
});

ActivityLogSchema.index({
    user: 1,
    createdAt: -1
});

module.exports = mongoose.model("ActivityLog", ActivityLogSchema);