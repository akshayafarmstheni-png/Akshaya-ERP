const mongoose = require("mongoose");

const PermissionSchema = new mongoose.Schema(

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

        module: {

            type: String,

            required: true,

            trim: true

        },

        action: {

            type: String,

            required: true,

            enum: [

                "CREATE",

                "READ",

                "UPDATE",

                "DELETE",

                "SEARCH",

                "EXPORT",

                "IMPORT",

                "APPROVE",

                "REJECT",

                "PRINT"

            ]

        },

        description: {

            type: String,

            default: ""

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

module.exports = mongoose.model("Permission", PermissionSchema);