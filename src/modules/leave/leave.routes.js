const express = require("express");

const router = express.Router();

const controller = require("./leave.controller");

const { authenticate } = require("../../middleware/auth.middleware");
const { authorizePermission } = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| Dashboard & Reports
|--------------------------------------------------------------------------
*/

router.get(
    "/search",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.statistics
);

router.get(
    "/pending",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.pendingLeaves
);

router.get(
    "/approved",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.approvedLeaves
);

router.get(
    "/rejected",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.rejectedLeaves
);

router.get(
    "/monthly-report",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.monthlyLeaveReport
);

router.get(
    "/register",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.leaveRegister
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:leaveNumber",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.findByLeaveNumber
);

router.get(
    "/employee/:employeeId",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.findByEmployee
);

router.get(
    "/employee/:employeeId/history",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.leaveHistory
);

router.get(
    "/employee/:employeeId/balance",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.leaveBalance
);

router.get(
    "/employee/:employeeId/lop",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.lossOfPay
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("LEAVE_CREATE"),
    controller.create
);

router.post(
    "/apply",
    authenticate,
    authorizePermission("LEAVE_CREATE"),
    controller.applyLeave
);

router.get(
    "/",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("LEAVE_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("LEAVE_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("LEAVE_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("LEAVE_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Leave Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/check",
    authenticate,
    authorizePermission("LEAVE_CHECK"),
    controller.checkerApprove
);

router.put(
    "/:id/approve",
    authenticate,
    authorizePermission("LEAVE_APPROVE"),
    controller.approveLeave
);

router.put(
    "/:id/reject",
    authenticate,
    authorizePermission("LEAVE_APPROVE"),
    controller.rejectLeave
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("LEAVE_CANCEL"),
    controller.cancelLeave
);

module.exports = router;