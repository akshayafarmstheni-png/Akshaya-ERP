const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Purchase Order Item
|--------------------------------------------------------------------------
*/

const purchaseOrderItem = Joi.object({

    product: Joi.string().required(),

    productCode: Joi.string()
        .trim()
        .required(),

    productName: Joi.string()
        .trim()
        .required(),

    hsnCode: Joi.string()
        .allow("", null),

    quantity: Joi.number()
        .positive()
        .required(),

    unit: Joi.string()
        .allow("", null),

    rate: Joi.number()
        .min(0)
        .required(),

    discountPercentage: Joi.number()
        .min(0)
        .max(100)
        .default(0),

    discountAmount: Joi.number()
        .min(0)
        .default(0),

    taxableAmount: Joi.number()
        .min(0)
        .required(),

    cgstAmount: Joi.number()
        .min(0)
        .default(0),

    sgstAmount: Joi.number()
        .min(0)
        .default(0),

    igstAmount: Joi.number()
        .min(0)
        .default(0),

    totalTaxAmount: Joi.number()
        .min(0)
        .default(0),

    lineTotal: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Create Purchase Order
|--------------------------------------------------------------------------
*/

const createPurchaseOrder = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    vendor: Joi.string().required(),

    purchaseOrderNumber: Joi.string()
        .trim()
        .required(),

    purchaseOrderDate: Joi.date()
        .default(Date.now),

    expectedDeliveryDate: Joi.date()
        .allow(null),

    items: Joi.array()
        .items(purchaseOrderItem)
        .min(1)
        .required(),

    totalQuantity: Joi.number()
        .min(0)
        .required(),

    subTotal: Joi.number()
        .min(0)
        .required(),

    discountAmount: Joi.number()
        .min(0)
        .default(0),

    taxableAmount: Joi.number()
        .min(0)
        .required(),

    cgstAmount: Joi.number()
        .min(0)
        .default(0),

    sgstAmount: Joi.number()
        .min(0)
        .default(0),

    igstAmount: Joi.number()
        .min(0)
        .default(0),

    totalTaxAmount: Joi.number()
        .min(0)
        .default(0),

    freightCharge: Joi.number()
        .min(0)
        .default(0),

    roundOff: Joi.number()
        .default(0),

    grandTotal: Joi.number()
        .min(0)
        .required(),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Purchase Order
|--------------------------------------------------------------------------
*/

const updatePurchaseOrder = createPurchaseOrder.fork(
    [
        "company",
        "branch",
        "vendor",
        "purchaseOrderNumber",
        "items",
        "grandTotal"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Approve Purchase Order
|--------------------------------------------------------------------------
*/

const approvePurchaseOrder = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Cancel Purchase Order
|--------------------------------------------------------------------------
*/

const cancelPurchaseOrder = Joi.object({

    remarks: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Partial Receipt
|--------------------------------------------------------------------------
*/

const partialReceipt = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Complete Receipt
|--------------------------------------------------------------------------
*/

const receivePurchaseOrder = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Zoho Integration
|--------------------------------------------------------------------------
*/

const updateZohoPurchaseOrder = Joi.object({

    zohoPurchaseOrderId: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Tally Integration
|--------------------------------------------------------------------------
*/

const updateTallyVoucher = Joi.object({

    tallyVoucherId: Joi.string()
        .trim()
        .required()

});

module.exports = {

    createPurchaseOrder,

    updatePurchaseOrder,

    approvePurchaseOrder,

    cancelPurchaseOrder,

    partialReceipt,

    receivePurchaseOrder,

    updateZohoPurchaseOrder,

    updateTallyVoucher

};