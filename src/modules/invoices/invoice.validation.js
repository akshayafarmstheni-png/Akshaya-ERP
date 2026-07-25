const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Invoice Item
|--------------------------------------------------------------------------
*/

const invoiceItem = Joi.object({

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
| Create Invoice
|--------------------------------------------------------------------------
*/

const createInvoice = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    customer: Joi.string().required(),

    salesOrder: Joi.string().required(),

    payment: Joi.string()
        .allow(null, ""),

    invoiceNumber: Joi.string()
        .trim()
        .required(),

    invoiceDate: Joi.date()
        .default(Date.now),

    dueDate: Joi.date()
        .allow(null),

    items: Joi.array()
        .items(invoiceItem)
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
| Update Invoice
|--------------------------------------------------------------------------
*/

const updateInvoice = createInvoice.fork(
    [
        "company",
        "branch",
        "customer",
        "salesOrder",
        "invoiceNumber",
        "items",
        "grandTotal"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Approve Invoice
|--------------------------------------------------------------------------
*/

const approveInvoice = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Cancel Invoice
|--------------------------------------------------------------------------
*/

const cancelInvoice = Joi.object({

    remarks: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Mark As Sent
|--------------------------------------------------------------------------
*/

const markAsSent = Joi.object({

    invoiceStatus: Joi.string()
        .valid("SENT")
        .default("SENT")

});

/*
|--------------------------------------------------------------------------
| Mark As Paid
|--------------------------------------------------------------------------
*/

const markAsPaid = Joi.object({

    invoiceStatus: Joi.string()
        .valid("PAID")
        .default("PAID")

});

/*
|--------------------------------------------------------------------------
| PDF Generation
|--------------------------------------------------------------------------
*/

const generatePdf = Joi.object({

    pdfUrl: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Zoho Integration
|--------------------------------------------------------------------------
*/

const updateZohoInvoice = Joi.object({

    zohoInvoiceId: Joi.string()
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

    createInvoice,

    updateInvoice,

    approveInvoice,

    cancelInvoice,

    markAsSent,

    markAsPaid,

    generatePdf,

    updateZohoInvoice,

    updateTallyVoucher

};