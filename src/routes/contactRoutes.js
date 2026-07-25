const createCrudRoutes = require("./createCrudRoutes");

const contactController = require("../controllers/contactController");

module.exports = createCrudRoutes(contactController);