const Joi = require("joi");

const salesOrderItemSchema = Joi.object({

    product: Joi.string().required(),

    productCode: Joi.string().trim().required(),

    productName: Joi.string().trim().required(),

    hsnCode: Joi.string().allow("", null),

    gstPercentage: Joi.number().min(0).max(100).default(0),

    quantity: Joi.number()
        .positive()
        .required(),

    unit: Joi.string().allow("", null),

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
        .default(0),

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
        .default(0)

});

const createSalesOrder = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    customer: Joi.string().required(),

    account: Joi.string().required(),

    salesPerson: Joi.string().required(),

    salesOrderNumber: Joi.string()
        .trim()
        .required(),

    orderDate: Joi.date().default(Date.now),

    expectedDeliveryDate: Joi.date()
        .allow(null),

    items: Joi.array()
        .items(salesOrderItemSchema)
        .min(1)
        .required(),

    totalQuantity: Joi.number()
        .min(0)
        .default(0),

    subTotal: Joi.number()
        .min(0)
        .default(0),

    discountAmount: Joi.number()
        .min(0)
        .default(0),

    taxableAmount: Joi.number()
        .min(0)
        .default(0),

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

const updateSalesOrder = createSalesOrder.fork(
    [
        "company",
        "branch",
        "customer",
        "account",
        "salesPerson",
        "salesOrderNumber",
        "items",
        "grandTotal"
    ],
    field => field.optional()
);

const rejectSalesOrder = Joi.object({

    remarks: Joi.string()
        .trim()
        .required()

});

const paymentStatus = Joi.object({

    paymentStatus: Joi.string()
        .valid(
            "UNPAID",
            "PARTIAL",
            "PAID"
        )
        .required()

});

const invoiceCreated = Joi.object({

    invoiceId: Joi.string()
        .required()

});

const zohoSalesOrder = Joi.object({

    zohoSalesOrderId: Joi.string()
        .required()

});

const shopifyOrder = Joi.object({

    shopifyOrderId: Joi.string()
        .required()

});

module.exports = {

    salesOrderItemSchema,

    createSalesOrder,

    updateSalesOrder,

    rejectSalesOrder,

    paymentStatus,

    invoiceCreated,

    zohoSalesOrder,

    shopifyOrder

};