const createController = require("./crudController");

const contactService = require("../services/contactService");

module.exports = createController(contactService);