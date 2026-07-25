const createCrudRoutes = require("./createCrudRoutes");

const vendorController = require("../controllers/vendorController");

module.exports = createCrudRoutes(vendorController);