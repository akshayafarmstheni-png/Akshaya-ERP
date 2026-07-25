const mongoose = require("mongoose");

const RoleSchema = new mongoose.Schema(

    {

        name: {

            type: String,

            required: true,

            unique: true,

            trim: true

        },

        code: {

            type: String,

            required: true,

            unique: true,

            uppercase: true,

            trim: true

        },

        description: {

            type: String,

            default: ""

        },

        permissions: [

            {

                type: mongoose.Schema.Types.ObjectId,

                ref: "Permission"

            }

        ],

        isSystem: {

            type: Boolean,

            default: false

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

    }

);

module.exports = mongoose.model("Role", RoleSchema);