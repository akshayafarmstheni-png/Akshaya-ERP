const createCrudRoutes = require("./createCrudRoutes");

const dealController = require("../controllers/dealController");

module.exports = createCrudRoutes(dealController);