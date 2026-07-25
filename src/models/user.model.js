const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(

    {

        firstName: {
            type: String,
            required: true,
            trim: true
        },

        lastName: {
            type: String,
            default: "",
            trim: true
        },

        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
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
            type: mongoose.Schema.Types.ObjectId,
            ref: "Role",
            required: true
        },

        department: {
            type: String,
            default: ""
        },

        designation: {
            type: String,
            default: ""
        },

        employeeId: {
            type: String,
            default: ""
        },

        profileImage: {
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

        emailVerified: {
            type: Boolean,
            default: false
        },

        mobileVerified: {
            type: Boolean,
            default: false
        },

        loginAttempts: {
            type: Number,
            default: 0
        },

        lastLogin: {
            type: Date,
            default: null
        },

        refreshToken: {
            type: String,
            default: null
        },

        passwordChangedAt: {
            type: Date,
            default: null
        },

        passwordResetToken: {
            type: String,
            default: null
        },

        passwordResetExpires: {
            type: Date,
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

    }

);

UserSchema.index({ email: 1 });

UserSchema.index({ username: 1 });

UserSchema.index({ mobile: 1 });

UserSchema.index({ role: 1 });

UserSchema.index({ status: 1 });

module.exports = mongoose.model("User", UserSchema);