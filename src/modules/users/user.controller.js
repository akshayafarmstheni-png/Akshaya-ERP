const BaseController = require("../../core/controller/BaseController");
const userService = require("./user.service");

class UserController extends BaseController {

    constructor() {
        super(userService);
    }

}

module.exports = new UserController();
