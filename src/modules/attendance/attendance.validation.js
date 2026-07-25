const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Attendance
|--------------------------------------------------------------------------
*/

const createAttendance = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    employee: Joi.string().required(),

    attendanceNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    attendanceDate: Joi.date()
        .required(),

    shift: Joi.string()
        .allow("", null),

    checkIn: Joi.date()
        .allow(null),

    checkOut: Joi.date()
        .allow(null),

    breakMinutes: Joi.number()
        .min(0)
        .default(0),

    workingMinutes: Joi.number()
        .min(0)
        .default(0),

    overtimeMinutes: Joi.number()
        .min(0)
        .default(0),

    lateMinutes: Joi.number()
        .min(0)
        .default(0),

    earlyLeavingMinutes: Joi.number()
        .min(0)
        .default(0),

    attendanceStatus: Joi.string()
        .valid(
            "PRESENT",
            "ABSENT",
            "HALF_DAY",
            "LEAVE",
            "HOLIDAY",
            "WEEK_OFF"
        )
        .default("PRESENT"),

    gpsLatitude: Joi.number()
        .allow(null),

    gpsLongitude: Joi.number()
        .allow(null),

    deviceId: Joi.string()
        .allow("", null),

    biometricId: Joi.string()
        .allow("", null),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Attendance
|--------------------------------------------------------------------------
*/

const updateAttendance = createAttendance.fork(
    [
        "company",
        "branch",
        "employee",
        "attendanceNumber",
        "attendanceDate"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Check In
|--------------------------------------------------------------------------
*/

const checkIn = Joi.object({

    checkIn: Joi.date()
        .default(() => new Date())

});

/*
|--------------------------------------------------------------------------
| Check Out
|--------------------------------------------------------------------------
*/

const checkOut = Joi.object({

    checkOut: Joi.date()
        .default(() => new Date())

});

/*
|--------------------------------------------------------------------------
| Break Update
|--------------------------------------------------------------------------
*/

const updateBreak = Joi.object({

    breakMinutes: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Overtime Update
|--------------------------------------------------------------------------
*/

const updateOvertime = Joi.object({

    overtimeMinutes: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Late Minutes
|--------------------------------------------------------------------------
*/

const updateLateMinutes = Joi.object({

    lateMinutes: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Early Leaving
|--------------------------------------------------------------------------
*/

const updateEarlyLeaving = Joi.object({

    earlyLeavingMinutes: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Regularization
|--------------------------------------------------------------------------
*/

const regularizationRequest = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

const approveRegularization = Joi.object({

    approverId: Joi.string()
        .required()

});

const rejectRegularization = Joi.object({

    approverId: Joi.string()
        .required(),

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchAttendance = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    employee: Joi.string()
        .allow("", null),

    attendanceStatus: Joi.string()
        .allow("", null),

    attendanceDate: Joi.date()
        .allow(null),

    fromDate: Joi.date()
        .allow(null),

    toDate: Joi.date()
        .allow(null)

});

/*
|--------------------------------------------------------------------------
| Payroll Summary Filter
|--------------------------------------------------------------------------
*/

const payrollSummary = Joi.object({

    employeeId: Joi.string()
        .required(),

    year: Joi.number()
        .min(2000)
        .required(),

    month: Joi.number()
        .min(1)
        .max(12)
        .required()

});

module.exports = {

    createAttendance,

    updateAttendance,

    checkIn,

    checkOut,

    updateBreak,

    updateOvertime,

    updateLateMinutes,

    updateEarlyLeaving,

    regularizationRequest,

    approveRegularization,

    rejectRegularization,

    searchAttendance,

    payrollSummary

};