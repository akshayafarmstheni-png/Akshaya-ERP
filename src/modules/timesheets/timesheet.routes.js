const express = require("express");

const router = express.Router();

const controller = require("./timesheet.controller");

const { authenticate } = require("../../middleware/auth.middleware");
const { authorizePermission } = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| Dashboard & Search
|--------------------------------------------------------------------------
*/

router.get(
    "/search",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.statistics
);

router.get(
    "/overtime-report",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.overtimeReport
);

router.get(
    "/productivity-report",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.productivityReport
);

router.get(
    "/payroll-summary",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.payrollSummary
);

router.get(
    "/pending-approval",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.pendingApproval
);

router.get(
    "/approved",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.approvedTimesheets
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:timesheetNumber",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.findByTimesheetNumber
);

router.get(
    "/employee/:employeeId",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.findByEmployee
);

router.get(
    "/project/:projectId",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.findByProject
);

router.get(
    "/task/:taskId",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.findByTask
);

router.get(
    "/date",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.findByDate
);

router.get(
    "/weekly/:employeeId",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.weekly
);

router.get(
    "/monthly/:employeeId",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.monthly
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("TIMESHEET_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("TIMESHEET_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("TIMESHEET_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("TIMESHEET_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("TIMESHEET_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Approval Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/submit",
    authenticate,
    authorizePermission("TIMESHEET_SUBMIT"),
    controller.submit
);

router.put(
    "/:id/check",
    authenticate,
    authorizePermission("TIMESHEET_CHECK"),
    controller.check
);

router.put(
    "/:id/approve",
    authenticate,
    authorizePermission("TIMESHEET_APPROVE"),
    controller.approve
);

router.put(
    "/:id/reject",
    authenticate,
    authorizePermission("TIMESHEET_APPROVE"),
    controller.reject
);

/*
|--------------------------------------------------------------------------
| Hours & Productivity
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/hours",
    authenticate,
    authorizePermission("TIMESHEET_UPDATE"),
    controller.updateHours
);

router.put(
    "/:id/productivity",
    authenticate,
    authorizePermission("TIMESHEET_UPDATE"),
    controller.updateProductivity
);

module.exports = router;