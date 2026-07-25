const createController = require("./crudController");

const accountService = require("../services/accountService");

module.exports = createController(accountService);