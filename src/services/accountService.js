const createService = require("./zohoCrudService");

module.exports = createService(
    "Accounts",
    "Account_Name,Phone,Website,Industry"
);