const Joi = require("joi");

const createProduct = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    category: Joi.string().allow(null, ""),

    brand: Joi.string().allow(null, ""),

    unit: Joi.string().allow(null, ""),

    warehouse: Joi.string().allow(null, ""),

    supplier: Joi.string().allow(null, ""),

    productCode: Joi.string().trim().required(),

    sku: Joi.string().trim().required(),

    barcode: Joi.string().allow("", null),

    productName: Joi.string().trim().required(),

    shortName: Joi.string().allow("", null),

    description: Joi.string().allow("", null),

    productType: Joi.string().valid(
        "Goods",
        "Service",
        "Raw Material",
        "Finished Goods",
        "Consumable"
    ),

    hsnCode: Joi.string().allow("", null),

    gstPercentage: Joi.number().min(0).max(100).default(0),

    purchasePrice: Joi.number().min(0).default(0),

    sellingPrice: Joi.number().min(0).default(0),

    mrp: Joi.number().min(0).default(0),

    costPrice: Joi.number().min(0).default(0),

    openingStock: Joi.number().min(0).default(0),

    currentStock: Joi.number().min(0).default(0),

    minimumStock: Joi.number().min(0).default(0),

    maximumStock: Joi.number().min(0).default(0),

    reorderLevel: Joi.number().min(0).default(0),

    weight: Joi.number().min(0).default(0),

    length: Joi.number().min(0).default(0),

    width: Joi.number().min(0).default(0),

    height: Joi.number().min(0).default(0),

    image: Joi.string().allow("", null),

    gallery: Joi.array().items(Joi.string()).default([]),

    status: Joi.string()
        .valid("ACTIVE", "INACTIVE")
        .default("ACTIVE")

});

const updateProduct = createProduct.fork(

    [

        "company",

        "branch",

        "productCode",

        "sku",

        "productName"

    ],

    field => field.optional()

);

const stockTransaction = Joi.object({

    quantity: Joi.number()
        .positive()
        .required()

});

const updateSellingPrice = Joi.object({

    sellingPrice: Joi.number()
        .min(0)
        .required()

});

const updatePurchasePrice = Joi.object({

    purchasePrice: Joi.number()
        .min(0)
        .required()

});

const updateMRP = Joi.object({

    mrp: Joi.number()
        .min(0)
        .required()

});

const updateGST = Joi.object({

    gstPercentage: Joi.number()
        .min(0)
        .max(100)
        .required()

});

const updateHSN = Joi.object({

    hsnCode: Joi.string()
        .required()

});

module.exports = {

    createProduct,

    updateProduct,

    stockTransaction,

    updateSellingPrice,

    updatePurchasePrice,

    updateMRP,

    updateGST,

    updateHSN

};