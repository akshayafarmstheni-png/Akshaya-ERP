const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Generate MRP
|--------------------------------------------------------------------------
*/

const generateMRP = Joi.object({

    company: Joi.string()
        .required(),

    branch: Joi.string()
        .required(),

    mrpNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    production: Joi.string()
        .required(),

    bom: Joi.string()
        .required(),

    finishedProduct: Joi.string()
        .required(),

    plannedProductionQuantity: Joi.number()
        .positive()
        .required(),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update MRP
|--------------------------------------------------------------------------
*/

const updateMRP = generateMRP.fork(

    [

        "company",

        "branch",

        "mrpNumber",

        "production",

        "bom",

        "finishedProduct",

        "plannedProductionQuantity"

    ],

    field => field.optional()

);

/*
|--------------------------------------------------------------------------
| Material Availability
|--------------------------------------------------------------------------
*/

const checkMaterialAvailability = Joi.object({});

/*
|--------------------------------------------------------------------------
| Material Reservation
|--------------------------------------------------------------------------
*/

const reserveMaterials = Joi.object({});

/*
|--------------------------------------------------------------------------
| Purchase Requisition
|--------------------------------------------------------------------------
*/

const createPurchaseRequisition = Joi.object({

    supplier: Joi.string()
        .allow("", null),

    expectedDate: Joi.date()
        .allow(null)

});

/*
|--------------------------------------------------------------------------
| Complete
|--------------------------------------------------------------------------
*/

const completeMRP = Joi.object({});

/*
|--------------------------------------------------------------------------
| Cancel
|--------------------------------------------------------------------------
*/

const cancelMRP = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

const mrpRegister = Joi.object({

    startDate: Joi.date()
        .required(),

    endDate: Joi.date()
        .required()

});

const shortageReport = Joi.object({

    warehouse: Joi.string()
        .allow("", null)

});

const purchaseRequirementReport = Joi.object({

    supplier: Joi.string()
        .allow("", null)

});

const inventoryAllocation = Joi.object({

    warehouse: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchMRP = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    status: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Dashboard
|--------------------------------------------------------------------------
*/

const dashboardFilter = Joi.object({

    startDate: Joi.date()
        .allow(null),

    endDate: Joi.date()
        .allow(null)

});

module.exports = {

    generateMRP,

    updateMRP,

    checkMaterialAvailability,

    reserveMaterials,

    createPurchaseRequisition,

    completeMRP,

    cancelMRP,

    mrpRegister,

    shortageReport,

    purchaseRequirementReport,

    inventoryAllocation,

    searchMRP,

    dashboardFilter

};