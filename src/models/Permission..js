const mongoose = require("mongoose");
const BaseModel = require("./BaseModel");

const PermissionSchema = new mongoose.Schema({

    module: {
        type: String,
        required: true,
        trim: true,
        uppercase: true
    },

    action: {
        type: String,
        required: true,
        enum: [
            "CREATE",
            "READ",
            "UPDATE",
            "DELETE",
            "IMPORT",
            "EXPORT",
            "APPROVE",
            "REJECT",
            "ASSIGN"
        ]
    },

    description: {
        type: String,
        default: ""
    },

    ...BaseModel

}, {
    timestamps: true,
    versionKey: false
});

PermissionSchema.index(
    {
        module: 1,
        action: 1
    },
    {
        unique: true
    }
);

module.exports = mongoose.model("Permission", PermissionSchema);