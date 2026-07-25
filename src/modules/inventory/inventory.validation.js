const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Inventory Transaction
|--------------------------------------------------------------------------
*/

const stockTransaction = Joi.object({

    quantity: Joi.number()
        .positive()
        .required(),

    rate: Joi.number()
        .min(0)
        .default(0),

    remarks: Joi.string()
        .trim()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Create Inventory
|--------------------------------------------------------------------------
*/

const createInventory = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    warehouse: Joi.string()
        .allow(null, ""),

    product: Joi.string().required(),

    batchNumber: Joi.string()
        .trim()
        .allow("", null),

    lotNumber: Joi.string()
        .trim()
        .allow("", null),

    expiryDate: Joi.date()
        .allow(null),

    openingStock: Joi.number()
        .min(0)
        .default(0),

    stockIn: Joi.number()
        .min(0)
        .default(0),

    stockOut: Joi.number()
        .min(0)
        .default(0),

    availableStock: Joi.number()
        .min(0)
        .default(0),

    reservedStock: Joi.number()
        .min(0)
        .default(0),

    damagedStock: Joi.number()
        .min(0)
        .default(0),

    minimumStock: Joi.number()
        .min(0)
        .default(0),

    reorderLevel: Joi.number()
        .min(0)
        .default(0),

    averageCost: Joi.number()
        .min(0)
        .default(0),

    inventoryValue: Joi.number()
        .min(0)
        .default(0)

});

/*
|--------------------------------------------------------------------------
| Update Inventory
|--------------------------------------------------------------------------
*/

const updateInventory = createInventory.fork(
    [
        "company",
        "branch",
        "product"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Stock In
|--------------------------------------------------------------------------
*/

const stockIn = stockTransaction;

/*
|--------------------------------------------------------------------------
| Stock Out
|--------------------------------------------------------------------------
*/

const stockOut = stockTransaction;

/*
|--------------------------------------------------------------------------
| Stock Adjustment
|--------------------------------------------------------------------------
*/

const stockAdjustment = stockTransaction;

/*
|--------------------------------------------------------------------------
| Warehouse Transfer
|--------------------------------------------------------------------------
*/

const transferStock = Joi.object({

    warehouseId: Joi.string()
        .required(),

    remarks: Joi.string()
        .trim()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Batch Update
|--------------------------------------------------------------------------
*/

const updateBatch = Joi.object({

    batchNumber: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Lot Update
|--------------------------------------------------------------------------
*/

const updateLot = Joi.object({

    lotNumber: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchInventory = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    warehouse: Joi.string()
        .allow("", null),

    product: Joi.string()
        .allow("", null),

    batchNumber: Joi.string()
        .allow("", null),

    lotNumber: Joi.string()
        .allow("", null)

});

module.exports = {

    createInventory,

    updateInventory,

    stockIn,

    stockOut,

    stockAdjustment,

    transferStock,

    updateBatch,

    updateLot,

    searchInventory

};