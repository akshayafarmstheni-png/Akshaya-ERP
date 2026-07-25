const mongoose = require("mongoose");

const DesignationSchema = new mongoose.Schema({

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

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
        required: true
    },

    designationCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    designationName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    level: {
        type: Number,
        default: 1
    },

    status: {
        type: String,
        enum: ["ACTIVE","INACTIVE"],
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

},{
    timestamps:true,
    versionKey:false
});

DesignationSchema.index({company:1});
DesignationSchema.index({branch:1});
DesignationSchema.index({department:1});
DesignationSchema.index({designationCode:1});

module.exports=mongoose.model("Designation",DesignationSchema);