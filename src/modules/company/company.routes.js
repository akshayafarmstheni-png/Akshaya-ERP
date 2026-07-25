const BaseCrudRouter = require("../../core/router/BaseCrudRouter");

const companyController = require("./company.controller");

const {
    authenticate
} = require("../../middleware/auth.middleware");

const {
    authorizePermission
} = require("../../middleware/rbac.middleware");

const router = BaseCrudRouter(companyController);

/*
|--------------------------------------------------------------------------
| Company Custom Routes
|--------------------------------------------------------------------------
*/

router.get(
    "/active/list",
    authenticate,
    authorizePermission("COMPANIES_READ"),
    companyController.getActiveCompanies
);

router.get(
    "/code/:companyCode",
    authenticate,
    authorizePermission("COMPANIES_READ"),
    companyController.findByCode
);

module.exports = router;