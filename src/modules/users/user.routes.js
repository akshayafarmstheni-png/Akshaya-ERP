const BaseCrudRouter = require("../../core/router/BaseCrudRouter");
const userController = require("./user.controller");

module.exports = BaseCrudRouter(userController);