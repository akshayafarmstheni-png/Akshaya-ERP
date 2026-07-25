const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

    firstName: {
        type: String,
        required: true,
        trim: true
    },

    lastName: {
        type: String,
        trim: true,
        default: ""
    },

    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    mobile: {
        type: String,
        default: ""
    },

    role: {
        type: String,
        default: "User"
    },

    department: {
        type: String,
        default: ""
    },

    designation: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: [
            "ACTIVE",
            "INACTIVE",
            "BLOCKED"
        ],
        default: "ACTIVE"
    },

    lastLogin: {
        type: Date,
        default: null
    },

    loginAttempts: {
        type: Number,
        default: 0
    },

    refreshToken: {
        type: String,
        default: null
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

module.exports = mongoose.model("User", UserSchema);