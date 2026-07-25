const mongoose = require("mongoose");

const WarehouseSchema = new mongoose.Schema(
{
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

    warehouseCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    warehouseName: {
        type: String,
        required: true,
        trim: true
    },

    warehouseType: {
        type: String,
        enum: [
            "MAIN",
            "SUB",
            "COLD_STORAGE",
            "RAW_MATERIAL",
            "FINISHED_GOODS",
            "DISTRIBUTION"
        ],
        default: "MAIN"
    },

    address: {
        type: String,
        default: ""
    },

    city: {
        type: String,
        default: ""
    },

    district: {
        type: String,
        default: ""
    },

    state: {
        type: String,
        default: ""
    },

    country: {
        type: String,
        default: "India"
    },

    pincode: {
        type: String,
        default: ""
    },

    contactPerson: {
        type: String,
        default: ""
    },

    mobile: {
        type: String,
        default: ""
    },

    email: {
        type: String,
        default: ""
    },

    totalCapacity: {
        type: Number,
        default: 0
    },

    utilizedCapacity: {
        type: Number,
        default: 0
    },

    availableCapacity: {
        type: Number,
        default: 0
    },

    temperatureControlled: {
        type: Boolean,
        default: false
    },

    minimumTemperature: {
        type: Number,
        default: null
    },

    maximumTemperature: {
        type: Number,
        default: null
    },

    status: {
        type: String,
        enum: [
            "ACTIVE",
            "INACTIVE",
            "UNDER_MAINTENANCE"
        ],
        default: "ACTIVE"
    },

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

WarehouseSchema.index({ warehouseCode: 1 });
WarehouseSchema.index({ warehouseName: 1 });
WarehouseSchema.index({ company: 1, branch: 1 });
WarehouseSchema.index({ status: 1 });

module.exports = mongoose.model("Warehouse", WarehouseSchema);