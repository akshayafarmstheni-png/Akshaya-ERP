const createCrudRoutes = require("./createCrudRoutes");

const leadController = require("../controllers/leadController");

module.exports = createCrudRoutes(leadController);