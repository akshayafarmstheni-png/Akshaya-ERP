const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Leave
|--------------------------------------------------------------------------
*/

const createLeave = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    employee: Joi.string().required(),

    leaveNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    leaveType: Joi.string()
        .valid(
            "CASUAL",
            "SICK",
            "EARNED",
            "MATERNITY",
            "PATERNITY",
            "COMPENSATORY",
            "LOSS_OF_PAY",
            "OPTIONAL_HOLIDAY",
            "WORK_FROM_HOME"
        )
        .required(),

    fromDate: Joi.date()
        .required(),

    toDate: Joi.date()
        .required(),

    totalDays: Joi.number()
        .min(0.5)
        .required(),

    reason: Joi.string()
        .allow("", null),

    attachment: Joi.string()
        .allow("", null),

    balanceBefore: Joi.number()
        .min(0)
        .default(0),

    balanceAfter: Joi.number()
        .min(0)
        .default(0),

    isHalfDay: Joi.boolean()
        .default(false),

    session: Joi.string()
        .valid(
            "FULL_DAY",
            "FIRST_HALF",
            "SECOND_HALF"
        )
        .default("FULL_DAY"),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Leave
|--------------------------------------------------------------------------
*/

const updateLeave = createLeave.fork(
    [
        "company",
        "branch",
        "employee",
        "leaveNumber",
        "leaveType",
        "fromDate",
        "toDate",
        "totalDays"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Apply Leave
|--------------------------------------------------------------------------
*/

const applyLeave = Joi.object({

    employee: Joi.string().required(),

    leaveType: Joi.string()
        .valid(
            "CASUAL",
            "SICK",
            "EARNED",
            "MATERNITY",
            "PATERNITY",
            "COMPENSATORY",
            "LOSS_OF_PAY",
            "OPTIONAL_HOLIDAY",
            "WORK_FROM_HOME"
        )
        .required(),

    fromDate: Joi.date().required(),

    toDate: Joi.date().required(),

    isHalfDay: Joi.boolean()
        .default(false),

    session: Joi.string()
        .valid(
            "FULL_DAY",
            "FIRST_HALF",
            "SECOND_HALF"
        )
        .default("FULL_DAY"),

    reason: Joi.string()
        .required(),

    attachment: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Workflow
|--------------------------------------------------------------------------
*/

const checkerApproval = Joi.object({

    checkerId: Joi.string()
        .required()

});

const approveLeave = Joi.object({

    approverId: Joi.string()
        .required()

});

const rejectLeave = Joi.object({

    approverId: Joi.string()
        .required(),

    remarks: Joi.string()
        .required()

});

const cancelLeave = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchLeave = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    employee: Joi.string()
        .allow("", null),

    leaveType: Joi.string()
        .allow("", null),

    leaveStatus: Joi.string()
        .allow("", null),

    fromDate: Joi.date()
        .allow(null),

    toDate: Joi.date()
        .allow(null)

});

/*
|--------------------------------------------------------------------------
| Report Filters
|--------------------------------------------------------------------------
*/

const monthlyLeaveReport = Joi.object({

    month: Joi.number()
        .min(1)
        .max(12)
        .required(),

    year: Joi.number()
        .required()

});

const leaveRegister = monthlyLeaveReport;

const leaveBalance = Joi.object({

    employeeId: Joi.string()
        .required()

});

const lossOfPay = Joi.object({

    employeeId: Joi.string()
        .required(),

    month: Joi.number()
        .min(1)
        .max(12)
        .required(),

    year: Joi.number()
        .required()

});

module.exports = {

    createLeave,

    updateLeave,

    applyLeave,

    checkerApproval,

    approveLeave,

    rejectLeave,

    cancelLeave,

    searchLeave,

    monthlyLeaveReport,

    leaveRegister,

    leaveBalance,

    lossOfPay

};