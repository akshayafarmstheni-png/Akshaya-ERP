const createCrudRoutes = require("./createCrudRoutes");

const invoiceController = require("../controllers/invoiceController");

module.exports = createCrudRoutes(invoiceController);