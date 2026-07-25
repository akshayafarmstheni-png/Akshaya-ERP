const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| BOM Item
|--------------------------------------------------------------------------
*/

const bomItem = Joi.object({

    product: Joi.string()
        .required(),

    quantity: Joi.number()
        .positive()
        .required(),

    unit: Joi.string()
        .required(),

    wastagePercentage: Joi.number()
        .min(0)
        .max(100)
        .default(0),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Create BOM
|--------------------------------------------------------------------------
*/

const createBOM = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    bomNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    bomName: Joi.string()
        .trim()
        .required(),

    finishedProduct: Joi.string()
        .required(),

    productionType: Joi.string()
        .valid(
            "GHEE",
            "CURD",
            "PANEER",
            "BUTTER",
            "PANCHAGAVYA",
            "JEEVAMIRTHAM",
            "FISH_AMINO_ACID",
            "VERMICOMPOST",
            "ORGANIC_MANURE",
            "OTHER"
        )
        .required(),

    version: Joi.number()
        .min(1)
        .default(1),

    outputQuantity: Joi.number()
        .positive()
        .required(),

    outputUnit: Joi.string()
        .default("Kg"),

    yieldPercentage: Joi.number()
        .min(0)
        .max(100)
        .default(100),

    rawMaterials: Joi.array()
        .items(bomItem)
        .min(1)
        .required(),

    effectiveFrom: Joi.date()
        .default(() => new Date()),

    effectiveTo: Joi.date()
        .allow(null),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update BOM
|--------------------------------------------------------------------------
*/

const updateBOM = createBOM.fork(

    [

        "company",

        "branch",

        "bomNumber",

        "bomName",

        "finishedProduct",

        "productionType",

        "outputQuantity",

        "rawMaterials"

    ],

    field => field.optional()

);

/*
|--------------------------------------------------------------------------
| Approval Workflow
|--------------------------------------------------------------------------
*/

const approveBOM = Joi.object({

    approverId: Joi.string()
        .required()

});

const rejectBOM = Joi.object({

    approverId: Joi.string()
        .required(),

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Lifecycle
|--------------------------------------------------------------------------
*/

const activateBOM = Joi.object({});

const deactivateBOM = Joi.object({});

const cloneBOM = Joi.object({});

/*
|--------------------------------------------------------------------------
| Material Requirement
|--------------------------------------------------------------------------
*/

const materialRequirement = Joi.object({

    quantity: Joi.number()
        .positive()
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchBOM = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    productionType: Joi.string()
        .allow("", null),

    status: Joi.string()
        .allow("", null),

    approvalStatus: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

const yieldAnalysis = Joi.object({});

const dashboardFilter = Joi.object({

    startDate: Joi.date()
        .allow(null),

    endDate: Joi.date()
        .allow(null)

});

module.exports = {

    createBOM,

    updateBOM,

    approveBOM,

    rejectBOM,

    activateBOM,

    deactivateBOM,

    cloneBOM,

    materialRequirement,

    searchBOM,

    yieldAnalysis,

    dashboardFilter

};