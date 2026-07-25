const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Delivery
|--------------------------------------------------------------------------
*/

const createDelivery = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    warehouse: Joi.string().required(),

    salesOrder: Joi.string().required(),

    invoice: Joi.string().allow(null, ""),

    customer: Joi.string().required(),

    deliveryNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    deliveryDate: Joi.date().required(),

    deliveryBoy: Joi.string()
        .allow(null, ""),

    vehicleNumber: Joi.string()
        .trim()
        .allow("", null),

    routeName: Joi.string()
        .trim()
        .allow("", null),

    deliveryAddress: Joi.string()
        .trim()
        .required(),

    contactPerson: Joi.string()
        .trim()
        .allow("", null),

    mobile: Joi.string()
        .trim()
        .allow("", null),

    estimatedArrival: Joi.date()
        .allow(null),

    distanceKm: Joi.number()
        .min(0)
        .default(0),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Delivery
|--------------------------------------------------------------------------
*/

const updateDelivery = createDelivery.fork(
    [
        "company",
        "branch",
        "warehouse",
        "salesOrder",
        "customer",
        "deliveryNumber"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Assign Delivery Boy
|--------------------------------------------------------------------------
*/

const assignDeliveryBoy = Joi.object({

    deliveryBoyId: Joi.string().required()

});

/*
|--------------------------------------------------------------------------
| Assign Route
|--------------------------------------------------------------------------
*/

const assignRoute = Joi.object({

    routeName: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Dispatch
|--------------------------------------------------------------------------
*/

const dispatch = Joi.object({});

/*
|--------------------------------------------------------------------------
| Start Delivery
|--------------------------------------------------------------------------
*/

const startDelivery = Joi.object({});

/*
|--------------------------------------------------------------------------
| Mark Delivered
|--------------------------------------------------------------------------
*/

const markDelivered = Joi.object({

    remarks: Joi.string()
        .trim()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Mark Failed
|--------------------------------------------------------------------------
*/

const markFailed = Joi.object({

    remarks: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Return To Warehouse
|--------------------------------------------------------------------------
*/

const returnToWarehouse = Joi.object({

    remarks: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| OTP Verification
|--------------------------------------------------------------------------
*/

const verifyOTP = Joi.object({});

/*
|--------------------------------------------------------------------------
| Upload Proof
|--------------------------------------------------------------------------
*/

const uploadProof = Joi.object({

    deliveryProofImage: Joi.string()
        .required(),

    customerSignature: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| GPS Location
|--------------------------------------------------------------------------
*/

const updateLocation = Joi.object({

    latitude: Joi.number()
        .min(-90)
        .max(90)
        .required(),

    longitude: Joi.number()
        .min(-180)
        .max(180)
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchDelivery = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    status: Joi.string()
        .allow("", null),

    deliveryBoy: Joi.string()
        .allow("", null),

    customer: Joi.string()
        .allow("", null),

    routeName: Joi.string()
        .allow("", null),

    deliveryDate: Joi.date()
        .allow(null)

});

module.exports = {

    createDelivery,

    updateDelivery,

    assignDeliveryBoy,

    assignRoute,

    dispatch,

    startDelivery,

    markDelivered,

    markFailed,

    returnToWarehouse,

    verifyOTP,

    uploadProof,

    updateLocation,

    searchDelivery

};