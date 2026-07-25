const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Timesheet
|--------------------------------------------------------------------------
*/

const createTimesheet = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    employee: Joi.string().required(),

    project: Joi.string().allow(null, ""),

    task: Joi.string().allow(null, ""),

    activity: Joi.string().allow(null, ""),

    timesheetNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    workDate: Joi.date()
        .required(),

    checkIn: Joi.date()
        .allow(null),

    checkOut: Joi.date()
        .allow(null),

    breakHours: Joi.number()
        .min(0)
        .default(0),

    totalHours: Joi.number()
        .min(0)
        .default(0),

    overtimeHours: Joi.number()
        .min(0)
        .default(0),

    billableHours: Joi.number()
        .min(0)
        .default(0),

    workDescription: Joi.string()
        .allow("", null),

    productivity: Joi.number()
        .min(0)
        .max(100)
        .default(100),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Timesheet
|--------------------------------------------------------------------------
*/

const updateTimesheet = createTimesheet.fork(
    [
        "company",
        "branch",
        "employee",
        "timesheetNumber",
        "workDate"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Workflow
|--------------------------------------------------------------------------
*/

const submitTimesheet = Joi.object({});

const checkTimesheet = Joi.object({

    checkerId: Joi.string()
        .required()

});

const approveTimesheet = Joi.object({

    approverId: Joi.string()
        .required()

});

const rejectTimesheet = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Hours
|--------------------------------------------------------------------------
*/

const updateHours = Joi.object({

    totalHours: Joi.number()
        .min(0)
        .required(),

    overtimeHours: Joi.number()
        .min(0)
        .required(),

    billableHours: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Productivity
|--------------------------------------------------------------------------
*/

const updateProductivity = Joi.object({

    productivity: Joi.number()
        .min(0)
        .max(100)
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchTimesheet = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    employee: Joi.string()
        .allow("", null),

    project: Joi.string()
        .allow("", null),

    task: Joi.string()
        .allow("", null),

    status: Joi.string()
        .allow("", null),

    workDate: Joi.date()
        .allow(null),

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

const reportFilter = Joi.object({

    employee: Joi.string()
        .allow("", null),

    project: Joi.string()
        .allow("", null),

    fromDate: Joi.date()
        .allow(null),

    toDate: Joi.date()
        .allow(null)

});

module.exports = {

    createTimesheet,

    updateTimesheet,

    submitTimesheet,

    checkTimesheet,

    approveTimesheet,

    rejectTimesheet,

    updateHours,

    updateProductivity,

    searchTimesheet,

    reportFilter

};