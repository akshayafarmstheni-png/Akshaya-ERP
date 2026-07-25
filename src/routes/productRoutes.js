const createCrudRoutes = require("./createCrudRoutes");

const productController = require("../controllers/productController");

module.exports = createCrudRoutes(productController);