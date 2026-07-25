const createService = require("./zohoCrudService");

module.exports = createService(
    "Leads",
    "First_Name,Last_Name,Company,Email,Phone,Lead_Status"
);