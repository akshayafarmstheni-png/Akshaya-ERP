const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Payment
|--------------------------------------------------------------------------
*/

const createPayment = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    customer: Joi.string().required(),

    salesOrder: Joi.string().required(),

    paymentNumber: Joi.string()
        .trim()
        .required(),

    paymentDate: Joi.date()
        .default(Date.now),

    paymentMethod: Joi.string()
        .valid(
            "CASH",
            "UPI",
            "BANK_TRANSFER",
            "CHEQUE",
            "NEFT",
            "RTGS",
            "IMPS",
            "CARD"
        )
        .required(),

    paymentType: Joi.string()
        .valid(
            "ADVANCE",
            "PARTIAL",
            "FULL"
        )
        .default("FULL"),

    amount: Joi.number()
        .positive()
        .required(),

    referenceNumber: Joi.string()
        .allow("", null),

    bankName: Joi.string()
        .allow("", null),

    transactionId: Joi.string()
        .allow("", null),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Payment
|--------------------------------------------------------------------------
*/

const updatePayment = createPayment.fork(
    [
        "company",
        "branch",
        "customer",
        "salesOrder",
        "paymentNumber",
        "paymentMethod",
        "amount"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Verify Payment
|--------------------------------------------------------------------------
*/

const verifyPayment = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Approve Payment
|--------------------------------------------------------------------------
*/

const approvePayment = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Reject Payment
|--------------------------------------------------------------------------
*/

const rejectPayment = Joi.object({

    remarks: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Receipt Generation
|--------------------------------------------------------------------------
*/

const generateReceipt = Joi.object({

    receiptGenerated: Joi.boolean()
        .default(true)

});

/*
|--------------------------------------------------------------------------
| Zoho Integration
|--------------------------------------------------------------------------
*/

const updateZohoPayment = Joi.object({

    zohoPaymentId: Joi.string()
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

/*
|--------------------------------------------------------------------------
| Payment Status
|--------------------------------------------------------------------------
*/

const updatePaymentStatus = Joi.object({

    paymentStatus: Joi.string()
        .valid(
            "PENDING",
            "VERIFIED",
            "APPROVED",
            "REJECTED"
        )
        .required()

});

module.exports = {

    createPayment,

    updatePayment,

    verifyPayment,

    approvePayment,

    rejectPayment,

    generateReceipt,

    updateZohoPayment,

    updateTallyVoucher,

    updatePaymentStatus

};