const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Production
|--------------------------------------------------------------------------
*/

const createProduction = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    productionNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    batchNumber: Joi.string()
        .trim()
        .uppercase()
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

    finishedProduct: Joi.string().required(),

    billOfMaterial: Joi.string()
        .allow("", null),

    plannedQuantity: Joi.number()
        .positive()
        .required(),

    actualQuantity: Joi.number()
        .min(0)
        .default(0),

    unit: Joi.string()
        .default("Kg"),

    rawMaterials: Joi.array().items(

        Joi.object({

            product: Joi.string()
                .required(),

            quantity: Joi.number()
                .positive()
                .required(),

            unit: Joi.string()
                .required()

        })

    ).default([]),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Production
|--------------------------------------------------------------------------
*/

const updateProduction = createProduction.fork(

    [

        "company",

        "branch",

        "productionNumber",

        "batchNumber",

        "productionType",

        "finishedProduct",

        "plannedQuantity"

    ],

    field => field.optional()

);

/*
|--------------------------------------------------------------------------
| Production Workflow
|--------------------------------------------------------------------------
*/

const startProduction = Joi.object({});

const completeProduction = Joi.object({

    actualQuantity: Joi.number()
        .positive()
        .required(),

    wastageQuantity: Joi.number()
        .min(0)
        .default(0)

});

const cancelProduction = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Quality Control
|--------------------------------------------------------------------------
*/

const approveQC = Joi.object({

    approvedBy: Joi.string()
        .required()

});

const rejectQC = Joi.object({

    approvedBy: Joi.string()
        .required(),

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Inventory Integration
|--------------------------------------------------------------------------
*/

const consumeMaterial = Joi.object({});

const receiveFinishedGoods = Joi.object({});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchProduction = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    productionType: Joi.string()
        .allow("", null),

    productionStatus: Joi.string()
        .allow("", null),

    qcStatus: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

const productionRegister = Joi.object({

    startDate: Joi.date()
        .required(),

    endDate: Joi.date()
        .required()

});

const dailyProduction = Joi.object({

    date: Joi.date()
        .required()

});

const batchTraceability = Joi.object({

    batchNumber: Joi.string()
        .required()

});

const materialConsumption = Joi.object({

    startDate: Joi.date()
        .required(),

    endDate: Joi.date()
        .required()

});

const wastageReport = Joi.object({

    startDate: Joi.date()
        .required(),

    endDate: Joi.date()
        .required()

});

const productionCostReport = Joi.object({

    startDate: Joi.date()
        .required(),

    endDate: Joi.date()
        .required()

});

module.exports = {

    createProduction,

    updateProduction,

    startProduction,

    completeProduction,

    cancelProduction,

    approveQC,

    rejectQC,

    consumeMaterial,

    receiveFinishedGoods,

    searchProduction,

    productionRegister,

    dailyProduction,

    batchTraceability,

    materialConsumption,

    wastageReport,

    productionCostReport

};