const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({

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

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        default: null
    },

    brand: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Brand",
        default: null
    },

    unit: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Unit",
        default: null
    },

    productCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    sku: {
        type: String,
        unique: true,
        required: true
    },

    barcode: {
        type: String,
        default: ""
    },

    productName: {
        type: String,
        required: true,
        trim: true
    },

    shortName: {
        type: String,
        default: ""
    },

    description: {
        type: String,
        default: ""
    },

    productType: {
        type: String,
        enum: [
            "Goods",
            "Service",
            "Raw Material",
            "Finished Goods",
            "Consumable"
        ],
        default: "Goods"
    },

    hsnCode: {
        type: String,
        default: ""
    },

    gstPercentage: {
        type: Number,
        default: 0
    },

    purchasePrice: {
        type: Number,
        default: 0
    },

    sellingPrice: {
        type: Number,
        default: 0
    },

    mrp: {
        type: Number,
        default: 0
    },

    costPrice: {
        type: Number,
        default: 0
    },

    openingStock: {
        type: Number,
        default: 0
    },

    currentStock: {
        type: Number,
        default: 0
    },

    minimumStock: {
        type: Number,
        default: 0
    },

    maximumStock: {
        type: Number,
        default: 0
    },

    reorderLevel: {
        type: Number,
        default: 0
    },

    weight: {
        type: Number,
        default: 0
    },

    length: {
        type: Number,
        default: 0
    },

    width: {
        type: Number,
        default: 0
    },

    height: {
        type: Number,
        default: 0
    },

    image: {
        type: String,
        default: ""
    },

    gallery: [{
        type: String
    }],

    warehouse: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Warehouse",
        default: null
    },

    supplier: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        default: null
    },

    zohoItemId: {
        type: String,
        default: ""
    },

    shopifyProductId: {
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

},{
    timestamps:true,
    versionKey:false
});

ProductSchema.index({productCode:1});
ProductSchema.index({sku:1});
ProductSchema.index({barcode:1});
ProductSchema.index({productName:1});
ProductSchema.index({category:1});
ProductSchema.index({brand:1});
ProductSchema.index({status:1});
ProductSchema.index({zohoItemId:1});
ProductSchema.index({shopifyProductId:1});

module.exports = mongoose.model(
    "Product",
    ProductSchema
);