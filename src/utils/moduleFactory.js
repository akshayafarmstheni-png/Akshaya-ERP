const createService = require("../services/zohoCrudService");
const createController = require("../controllers/crudController");
const createCrudRoutes = require("../routes/createCrudRoutes");

function buildModule(moduleConfig) {

    const service = createService(
        moduleConfig.name,
        moduleConfig.fields
    );

    const controller = createController(service);

    const router = createCrudRoutes(controller);

    return router;
}

module.exports = buildModule;