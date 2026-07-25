const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Asset
|--------------------------------------------------------------------------
*/

const createAsset = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    assetNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    assetName: Joi.string()
        .trim()
        .required(),

    assetCategory: Joi.string()
        .valid(
            "LAPTOP",
            "DESKTOP",
            "MONITOR",
            "MOBILE",
            "TABLET",
            "PRINTER",
            "SCANNER",
            "VEHICLE",
            "FURNITURE",
            "NETWORK",
            "SERVER",
            "OTHER"
        )
        .required(),

    brand: Joi.string()
        .allow("", null),

    model: Joi.string()
        .allow("", null),

    serialNumber: Joi.string()
        .allow("", null),

    qrCode: Joi.string()
        .allow("", null),

    barcode: Joi.string()
        .allow("", null),

    purchaseDate: Joi.date()
        .allow(null),

    purchaseCost: Joi.number()
        .min(0)
        .default(0),

    supplier: Joi.string()
        .allow("", null),

    warrantyStart: Joi.date()
        .allow(null),

    warrantyEnd: Joi.date()
        .allow(null),

    depreciationRate: Joi.number()
        .min(0)
        .max(100)
        .default(0),

    currentValue: Joi.number()
        .min(0)
        .default(0),

    location: Joi.string()
        .allow("", null),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Asset
|--------------------------------------------------------------------------
*/

const updateAsset = createAsset.fork(
    [
        "company",
        "branch",
        "assetNumber",
        "assetName",
        "assetCategory"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Asset Assignment
|--------------------------------------------------------------------------
*/

const assignAsset = Joi.object({

    employeeId: Joi.string()
        .required(),

    assignedDate: Joi.date()
        .default(() => new Date())

});

const returnAsset = Joi.object({

    returnDate: Joi.date()
        .default(() => new Date())

});

const transferAsset = Joi.object({

    employeeId: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Maintenance
|--------------------------------------------------------------------------
*/

const scheduleMaintenance = Joi.object({

    maintenanceDueDate: Joi.date()
        .required()

});

const completeMaintenance = Joi.object({});

/*
|--------------------------------------------------------------------------
| Disposal
|--------------------------------------------------------------------------
*/

const disposeAsset = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchAsset = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    assetCategory: Joi.string()
        .allow("", null),

    assetStatus: Joi.string()
        .allow("", null),

    assignedTo: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Report Filters
|--------------------------------------------------------------------------
*/

const warrantyReport = Joi.object({

    days: Joi.number()
        .min(1)
        .max(365)
        .default(30)

});

const assetRegister = Joi.object({});

const depreciationReport = Joi.object({});

module.exports = {

    createAsset,

    updateAsset,

    assignAsset,

    returnAsset,

    transferAsset,

    scheduleMaintenance,

    completeMaintenance,

    disposeAsset,

    searchAsset,

    warrantyReport,

    assetRegister,

    depreciationReport

};