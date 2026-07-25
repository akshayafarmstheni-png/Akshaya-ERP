const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Warehouse
|--------------------------------------------------------------------------
*/

const createWarehouse = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    warehouseCode: Joi.string()
        .trim()
        .uppercase()
        .required(),

    warehouseName: Joi.string()
        .trim()
        .required(),

    warehouseType: Joi.string()
        .valid(
            "MAIN",
            "SUB",
            "COLD_STORAGE",
            "RAW_MATERIAL",
            "FINISHED_GOODS",
            "DISTRIBUTION"
        )
        .default("MAIN"),

    address: Joi.string()
        .allow("", null),

    city: Joi.string()
        .allow("", null),

    district: Joi.string()
        .allow("", null),

    state: Joi.string()
        .allow("", null),

    country: Joi.string()
        .default("India"),

    pincode: Joi.string()
        .allow("", null),

    contactPerson: Joi.string()
        .allow("", null),

    mobile: Joi.string()
        .allow("", null),

    email: Joi.string()
        .email()
        .allow("", null),

    totalCapacity: Joi.number()
        .min(0)
        .default(0),

    utilizedCapacity: Joi.number()
        .min(0)
        .default(0),

    availableCapacity: Joi.number()
        .min(0)
        .default(0),

    temperatureControlled: Joi.boolean()
        .default(false),

    minimumTemperature: Joi.number()
        .allow(null),

    maximumTemperature: Joi.number()
        .allow(null),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Warehouse
|--------------------------------------------------------------------------
*/

const updateWarehouse = createWarehouse.fork(
    [
        "company",
        "branch",
        "warehouseCode",
        "warehouseName"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Activate Warehouse
|--------------------------------------------------------------------------
*/

const activateWarehouse = Joi.object({});

/*
|--------------------------------------------------------------------------
| Deactivate Warehouse
|--------------------------------------------------------------------------
*/

const deactivateWarehouse = Joi.object({});

/*
|--------------------------------------------------------------------------
| Maintenance Mode
|--------------------------------------------------------------------------
*/

const maintenanceMode = Joi.object({

    remarks: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Capacity Update
|--------------------------------------------------------------------------
*/

const updateCapacity = Joi.object({

    utilizedCapacity: Joi.number()
        .min(0)
        .required(),

    availableCapacity: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Increase Capacity
|--------------------------------------------------------------------------
*/

const increaseCapacity = Joi.object({

    quantity: Joi.number()
        .positive()
        .required()

});

/*
|--------------------------------------------------------------------------
| Decrease Capacity
|--------------------------------------------------------------------------
*/

const decreaseCapacity = Joi.object({

    quantity: Joi.number()
        .positive()
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchWarehouse = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    warehouseType: Joi.string()
        .allow("", null),

    city: Joi.string()
        .allow("", null),

    district: Joi.string()
        .allow("", null),

    status: Joi.string()
        .allow("", null)

});

module.exports = {

    createWarehouse,

    updateWarehouse,

    activateWarehouse,

    deactivateWarehouse,

    maintenanceMode,

    updateCapacity,

    increaseCapacity,

    decreaseCapacity,

    searchWarehouse

};