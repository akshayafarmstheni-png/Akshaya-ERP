const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Payroll
|--------------------------------------------------------------------------
*/

const createPayroll = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    employee: Joi.string().required(),

    payrollNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    payrollMonth: Joi.number()
        .min(1)
        .max(12)
        .required(),

    payrollYear: Joi.number()
        .min(2000)
        .required(),

    salaryStructure: Joi.string()
        .allow("", null),

    basicSalary: Joi.number()
        .min(0)
        .required(),

    hra: Joi.number()
        .min(0)
        .default(0),

    da: Joi.number()
        .min(0)
        .default(0),

    conveyance: Joi.number()
        .min(0)
        .default(0),

    medicalAllowance: Joi.number()
        .min(0)
        .default(0),

    specialAllowance: Joi.number()
        .min(0)
        .default(0),

    incentive: Joi.number()
        .min(0)
        .default(0),

    bonus: Joi.number()
        .min(0)
        .default(0),

    overtimeAmount: Joi.number()
        .min(0)
        .default(0),

    pf: Joi.number()
        .min(0)
        .default(0),

    esi: Joi.number()
        .min(0)
        .default(0),

    professionalTax: Joi.number()
        .min(0)
        .default(0),

    tds: Joi.number()
        .min(0)
        .default(0),

    loanDeduction: Joi.number()
        .min(0)
        .default(0),

    advanceDeduction: Joi.number()
        .min(0)
        .default(0),

    otherDeduction: Joi.number()
        .min(0)
        .default(0),

    paymentMode: Joi.string()
        .valid(
            "BANK_TRANSFER",
            "CASH",
            "CHEQUE",
            "UPI"
        )
        .default("BANK_TRANSFER"),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Payroll
|--------------------------------------------------------------------------
*/

const updatePayroll = createPayroll.fork(
    [
        "company",
        "branch",
        "employee",
        "payrollNumber",
        "payrollMonth",
        "payrollYear",
        "basicSalary"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Generate Payroll
|--------------------------------------------------------------------------
*/

const generatePayroll = Joi.object({});

/*
|--------------------------------------------------------------------------
| Approve Payroll
|--------------------------------------------------------------------------
*/

const approvePayroll = Joi.object({

    approverId: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Mark As Paid
|--------------------------------------------------------------------------
*/

const markAsPaid = Joi.object({

    paymentMode: Joi.string()
        .valid(
            "BANK_TRANSFER",
            "CASH",
            "CHEQUE",
            "UPI"
        )
        .required(),

    paymentDate: Joi.date()
        .default(() => new Date())

});

/*
|--------------------------------------------------------------------------
| Cancel Payroll
|--------------------------------------------------------------------------
*/

const cancelPayroll = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchPayroll = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    employee: Joi.string()
        .allow("", null),

    payrollMonth: Joi.number()
        .min(1)
        .max(12)
        .allow(null),

    payrollYear: Joi.number()
        .allow(null),

    paymentStatus: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Report Filters
|--------------------------------------------------------------------------
*/

const monthlyPayrollFilter = Joi.object({

    month: Joi.number()
        .min(1)
        .max(12)
        .required(),

    year: Joi.number()
        .required()

});

const payrollRegisterFilter = monthlyPayrollFilter;

const bankTransferFilter = monthlyPayrollFilter;

const statutoryReportFilter = monthlyPayrollFilter;

/*
|--------------------------------------------------------------------------
| Payslip
|--------------------------------------------------------------------------
*/

const payslip = Joi.object({

    id: Joi.string()
        .required()

});

module.exports = {

    createPayroll,

    updatePayroll,

    generatePayroll,

    approvePayroll,

    markAsPaid,

    cancelPayroll,

    searchPayroll,

    monthlyPayrollFilter,

    payrollRegisterFilter,

    bankTransferFilter,

    statutoryReportFilter,

    payslip

};