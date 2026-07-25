const BaseService = require("../../core/service/BaseService");
const userRepository = require("./user.repository");

class UserService extends BaseService {

    constructor() {
        super(userRepository);
    }

}

module.exports = new UserService();