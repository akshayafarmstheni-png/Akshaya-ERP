const createCrudRoutes = require("./createCrudRoutes");

const accountController = require("../controllers/accountController");

module.exports = createCrudRoutes(accountController);