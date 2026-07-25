const express = require("express");

const router = express.Router();

const controller = require("./employee.controller");

const {
    authenticate
} = require("../../middleware/auth.middleware");

const {
    authorizePermission
} = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| CRUD Routes
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("EMPLOYEES_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("EMPLOYEES_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Search & Dashboard
|--------------------------------------------------------------------------
*/

router.get(
    "/search/list",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.search
);

router.get(
    "/dashboard/statistics",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Employee Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/code/:employeeCode",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.findByCode
);

router.get(
    "/user/:userId",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.findByUser
);

router.get(
    "/company/:companyId",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.findByCompany
);

router.get(
    "/branch/:branchId",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.findByBranch
);

router.get(
    "/department/:departmentId",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.findByDepartment
);

router.get(
    "/designation/:designationId",
    authenticate,
    authorizePermission("EMPLOYEES_READ"),
    controller.findByDesignation
);

/*
|--------------------------------------------------------------------------
| Employee Actions
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/transfer",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.transfer
);

router.put(
    "/:id/promote",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.promote
);

router.put(
    "/:id/change-department",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.changeDepartment
);

router.put(
    "/:id/change-reporting-manager",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.changeReportingManager
);

router.put(
    "/:id/activate",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.activate
);

router.put(
    "/:id/deactivate",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.deactivate
);

router.put(
    "/:id/relieve",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.relieve
);

router.put(
    "/:id/terminate",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.terminate
);

router.put(
    "/:id/rejoin",
    authenticate,
    authorizePermission("EMPLOYEES_UPDATE"),
    controller.rejoin
);

module.exports = router;