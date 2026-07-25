const Joi = require("joi");

/*
|--------------------------------------------------------------------------
| Create Project
|--------------------------------------------------------------------------
*/

const createProject = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    customer: Joi.string().allow(null, ""),

    manager: Joi.string().required(),

    projectNumber: Joi.string()
        .trim()
        .uppercase()
        .required(),

    projectName: Joi.string()
        .trim()
        .min(3)
        .max(200)
        .required(),

    description: Joi.string()
        .allow("", null),

    category: Joi.string()
        .valid(
            "CONSTRUCTION",
            "AGRICULTURE",
            "CRM",
            "ERP",
            "MARKETING",
            "IT",
            "OTHER"
        )
        .default("OTHER"),

    status: Joi.string()
        .valid(
            "PLANNED",
            "ACTIVE",
            "ON_HOLD",
            "COMPLETED",
            "CANCELLED"
        )
        .default("PLANNED"),

    priority: Joi.string()
        .valid(
            "LOW",
            "MEDIUM",
            "HIGH",
            "URGENT"
        )
        .default("MEDIUM"),

    budget: Joi.number()
        .min(0)
        .default(0),

    estimatedCost: Joi.number()
        .min(0)
        .default(0),

    actualCost: Joi.number()
        .min(0)
        .default(0),

    startDate: Joi.date()
        .required(),

    expectedEndDate: Joi.date()
        .greater(Joi.ref("startDate"))
        .required(),

    members: Joi.array()
        .items(Joi.string())
        .default([]),

    documents: Joi.array()
        .items(Joi.string())
        .default([]),

    remarks: Joi.string()
        .allow("", null)

});

/*
|--------------------------------------------------------------------------
| Update Project
|--------------------------------------------------------------------------
*/

const updateProject = createProject.fork(
    [
        "company",
        "branch",
        "manager",
        "projectNumber",
        "projectName",
        "startDate",
        "expectedEndDate"
    ],
    field => field.optional()
);

/*
|--------------------------------------------------------------------------
| Team Management
|--------------------------------------------------------------------------
*/

const addMember = Joi.object({

    employeeId: Joi.string()
        .required()

});

const removeMember = Joi.object({

    employeeId: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Workflow
|--------------------------------------------------------------------------
*/

const startProject = Joi.object({});

const holdProject = Joi.object({

    remarks: Joi.string()
        .required()

});

const resumeProject = Joi.object({});

const completeProject = Joi.object({

    remarks: Joi.string()
        .allow("", null)

});

const cancelProject = Joi.object({

    remarks: Joi.string()
        .required()

});

/*
|--------------------------------------------------------------------------
| Progress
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
| Financials
|--------------------------------------------------------------------------
*/

const updateBudget = Joi.object({

    budget: Joi.number()
        .min(0)
        .required()

});

const updateEstimatedCost = Joi.object({

    estimatedCost: Joi.number()
        .min(0)
        .required()

});

const updateActualCost = Joi.object({

    actualCost: Joi.number()
        .min(0)
        .required()

});

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

const searchProject = Joi.object({

    keyword: Joi.string()
        .trim()
        .allow("", null),

    status: Joi.string()
        .allow("", null),

    priority: Joi.string()
        .allow("", null),

    manager: Joi.string()
        .allow("", null),

    customer: Joi.string()
        .allow("", null),

    category: Joi.string()
        .allow("", null),

    startDate: Joi.date()
        .allow(null),

    expectedEndDate: Joi.date()
        .allow(null)

});

module.exports = {

    createProject,

    updateProject,

    addMember,

    removeMember,

    startProject,

    holdProject,

    resumeProject,

    completeProject,

    cancelProject,

    updateProgress,

    updateBudget,

    updateEstimatedCost,

    updateActualCost,

    searchProject

};