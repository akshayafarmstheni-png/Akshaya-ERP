const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Task
|--------------------------------------------------------------------------
*/

const createTask = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    department: Joi.string().allow(null, ""),

    assignedBy: Joi.string().required(),

    assignedTo: Joi.string().required(),

    activity: Joi.string().allow(null, ""),

    project: Joi.string().allow(null, ""),

    taskNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    title: Joi.string()
        .trim()
        .min(3)
        .max(200)
        .required(),

    description: Joi.string()
        .allow("", null),

    priority: Joi.string()
        .valid(
            "LOW",
            "MEDIUM",
            "HIGH",
            "URGENT"
        )
        .default("MEDIUM"),

    startDate: Joi.date()
        .required(),

    dueDate: Joi.date()
        .greater(Joi.ref("startDate"))
        .required(),

    estimatedHours: Joi.number()
        .min(0)
        .default(0),

    recurring: Joi.boolean()
        .default(false),

    recurringType: Joi.string()
        .valid(
            "DAILY",
            "WEEKLY",
            "MONTHLY",
            "YEARLY"
        )
        .allow(null),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Task
|--------------------------------------------------------------------------
*/

const updateTask = createTask.fork(
    [
        "company",
        "branch",
        "assignedBy",
        "assignedTo",
        "taskNumber",
        "title",
        "startDate",
        "dueDate"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Assign Task
|--------------------------------------------------------------------------
*/

const assignTask = Joi.object({

    employeeId: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Reassign Task
|--------------------------------------------------------------------------
*/

const reassignTask = Joi.object({

    employeeId: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Start Task
|--------------------------------------------------------------------------
*/

const startTask = Joi.object({});

/*
|--------------------------------------------------------------------------
| Update Progress
|--------------------------------------------------------------------------
*/

const updateProgress = Joi.object({

    progress: Joi.number()
        .min(0)
        .max(100)
        .required()

});

/*
|--------------------------------------------------------------------------
| Complete Task
|--------------------------------------------------------------------------
*/

const completeTask = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Cancel Task
|--------------------------------------------------------------------------
*/

const cancelTask = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Hold Task
|--------------------------------------------------------------------------
*/

const holdTask = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Resume Task
|--------------------------------------------------------------------------
*/

const resumeTask = Joi.object({});

/*
|--------------------------------------------------------------------------
| Update Actual Hours
|--------------------------------------------------------------------------
*/

const updateActualHours = Joi.object({

    actualHours: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchTask = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    status: Joi.string()
        .allow("", null),

    priority: Joi.string()
        .allow("", null),

    assignedTo: Joi.string()
        .allow("", null),

    department: Joi.string()
        .allow("", null),

    startDate: Joi.date()
        .allow(null),

    dueDate: Joi.date()
        .allow(null)

});

module.exports = {

    createTask,

    updateTask,

    assignTask,

    reassignTask,

    startTask,

    updateProgress,

    completeTask,

    cancelTask,

    holdTask,

    resumeTask,

    updateActualHours,

    searchTask

};