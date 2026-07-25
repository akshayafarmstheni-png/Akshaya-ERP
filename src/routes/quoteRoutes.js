const createCrudRoutes = require("./createCrudRoutes");

const quoteController = require("../controllers/quoteController");

module.exports = createCrudRoutes(quoteController);