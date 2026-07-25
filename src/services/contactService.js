const createService = require("./zohoCrudService");

module.exports = createService(
    "Contacts",
    "First_Name,Last_Name,Email,Phone"
);