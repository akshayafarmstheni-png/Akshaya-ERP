const createCrudRoutes = require("./createCrudRoutes");

const purchaseOrderController = require("../controllers/purchaseOrderController");

module.exports = createCrudRoutes(purchaseOrderController);