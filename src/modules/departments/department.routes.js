const BaseCrudRouter = require("../../core/router/BaseCrudRouter");

const controller = require("./department.controller");

const {
    authenticate
} = require("../../middleware/auth.middleware");

const {
    authorizePermission
} = require("../../middleware/rbac.middleware");

const router = BaseCrudRouter(controller);

router.get(
    "/active/list",
    authenticate,
    authorizePermission("DEPARTMENTS_READ"),
    controller.getActiveDepartments
);

router.get(
    "/code/:departmentCode",
    authenticate,
    authorizePermission("DEPARTMENTS_READ"),
    controller.findByCode
);

router.get(
    "/company/:companyId",
    authenticate,
    authorizePermission("DEPARTMENTS_READ"),
    controller.findByCompany
);

router.get(
    "/branch/:branchId",
    authenticate,
    authorizePermission("DEPARTMENTS_READ"),
    controller.findByBranch
);

module.exports = router;