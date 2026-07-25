const createCrudRoutes = require("./createCrudRoutes");

const salesOrderController = require("../controllers/salesOrderController");

module.exports = createCrudRoutes(salesOrderController);