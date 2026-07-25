const Joi = require("joi");

const createLead = Joi.object({

    company: Joi.string().required(),

    branch: Joi.string().required(),

    owner: Joi.string().required(),

    leadNumber: Joi.string().required(),

    firstName: Joi.string().allow("", null),

    lastName: Joi.string().allow("", null),

    companyName: Joi.string().allow("", null),

    email: Joi.string().email().allow("", null),

    mobile: Joi.string().required(),

    alternateMobile: Joi.string().allow("", null),

    phone: Joi.string().allow("", null),

    website: Joi.string().allow("", null),

    leadSource: Joi.string().required(),

    leadStatus: Joi.string().required(),

    industry: Joi.string().allow("", null),

    annualRevenue: Joi.number().default(0),

    employees: Joi.number().default(0),

    rating: Joi.string().allow("", null),

    expectedRevenue: Joi.number().default(0),

    probability: Joi.number().default(0),

    addressLine1: Joi.string().allow("", null),

    addressLine2: Joi.string().allow("", null),

    city: Joi.string().allow("", null),

    district: Joi.string().allow("", null),

    state: Joi.string().allow("", null),

    country: Joi.string().allow("", null),

    pincode: Joi.string().allow("", null),

    description: Joi.string().allow("", null),

    nextFollowUp: Joi.date().allow(null)

});

const updateLead = createLead.fork(

    [

        "company",

        "branch",

        "owner",

        "leadNumber",

        "mobile",

        "leadSource",

        "leadStatus"

    ],

    field => field.optional()

);

module.exports = {

    createLead,

    updateLead

};