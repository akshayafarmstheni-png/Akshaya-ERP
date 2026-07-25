const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Activity
|--------------------------------------------------------------------------
*/

const createActivity = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    lead: Joi.string().allow(null, ""),

    contact: Joi.string().allow(null, ""),

    account: Joi.string().allow(null, ""),

    salesOrder: Joi.string().allow(null, ""),

    activityNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    subject: Joi.string()
        .trim()
        .required(),

    activityType: Joi.string()
        .valid(
            "CALL",
            "MEETING",
            "TASK",
            "EMAIL",
            "VISIT",
            "FOLLOW_UP",
            "DEMO",
            "OTHER"
        )
        .required(),

    priority: Joi.string()
        .valid(
            "LOW",
            "MEDIUM",
            "HIGH",
            "URGENT"
        )
        .default("MEDIUM"),

    assignedTo: Joi.string()
        .required(),

    startDate: Joi.date()
        .required(),

    dueDate: Joi.date()
        .greater(Joi.ref("startDate"))
        .required(),

    durationMinutes: Joi.number()
        .min(0)
        .default(0),

    location: Joi.string()
        .allow("", null),

    description: Joi.string()
        .allow("", null),

    outcome: Joi.string()
        .allow("", null),

    nextFollowUpDate: Joi.date()
        .allow(null)

});

/*
|--------------------------------------------------------------------------
| Update Activity
|--------------------------------------------------------------------------
*/

const updateActivity = createActivity.fork(
    [
        "company",
        "branch",
        "activityNumber",
        "subject",
        "assignedTo",
        "startDate",
        "dueDate"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Assign Employee
|--------------------------------------------------------------------------
*/

const assignEmployee = Joi.object({

    employeeId: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Start Activity
|--------------------------------------------------------------------------
*/

const startActivity = Joi.object({});

/*
|--------------------------------------------------------------------------
| Complete Activity
|--------------------------------------------------------------------------
*/

const completeActivity = Joi.object({

    outcome: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Cancel Activity
|--------------------------------------------------------------------------
*/

const cancelActivity = Joi.object({

    reason: Joi.string()
        .trim()
        .required()

});

/*
|--------------------------------------------------------------------------
| Mark Overdue
|--------------------------------------------------------------------------
*/

const markOverdue = Joi.object({});

/*
|--------------------------------------------------------------------------
| Schedule Follow-up
|--------------------------------------------------------------------------
*/

const scheduleFollowUp = Joi.object({

    nextFollowUpDate: Joi.date()
        .required()

});

/*
|--------------------------------------------------------------------------
| Reminder Sent
|--------------------------------------------------------------------------
*/

const markReminderSent = Joi.object({});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchActivity = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    activityType: Joi.string()
        .allow("", null),

    status: Joi.string()
        .allow("", null),

    priority: Joi.string()
        .allow("", null),

    assignedTo: Joi.string()
        .allow("", null),

    startDate: Joi.date()
        .allow(null),

    dueDate: Joi.date()
        .allow(null)

});

module.exports = {

    createActivity,

    updateActivity,

    assignEmployee,

    startActivity,

    completeActivity,

    cancelActivity,

    markOverdue,

    scheduleFollowUp,

    markReminderSent,

    searchActivity

};