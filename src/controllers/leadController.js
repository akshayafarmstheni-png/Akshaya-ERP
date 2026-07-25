const createController = require("./crudController");

const leadService = require("../services/leadService");

module.exports = createController(leadService);