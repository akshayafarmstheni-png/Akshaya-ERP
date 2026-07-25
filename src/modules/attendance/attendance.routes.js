const express = require("express");

const router = express.Router();

const controller = require("./attendance.controller");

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
    authorizePermission("ATTENDANCE_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.statistics
);

router.get(
    "/daily",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.dailyAttendance
);

router.get(
    "/late-arrivals",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.lateArrivals
);

router.get(
    "/early-leaving",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.earlyLeaving
);

router.get(
    "/overtime",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.overtimeEmployees
);

router.get(
    "/absent",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.absentEmployees
);

router.get(
    "/pending-regularization",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.pendingRegularization
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:attendanceNumber",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.findByAttendanceNumber
);

router.get(
    "/employee/:employeeId",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.findByEmployee
);

router.get(
    "/employee/:employeeId/monthly",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.monthlyAttendance
);

router.get(
    "/date",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.findByDate
);

router.get(
    "/payroll-summary/:employeeId",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.payrollSummary
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("ATTENDANCE_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("ATTENDANCE_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("ATTENDANCE_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Attendance Actions
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/check-in",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.checkIn
);

router.put(
    "/:id/check-out",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.checkOut
);

router.put(
    "/:id/break",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.updateBreak
);

router.put(
    "/:id/overtime",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.updateOvertime
);

router.put(
    "/:id/late-minutes",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.updateLateMinutes
);

router.put(
    "/:id/early-leaving",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.updateEarlyLeaving
);

/*
|--------------------------------------------------------------------------
| Regularization Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/request-regularization",
    authenticate,
    authorizePermission("ATTENDANCE_UPDATE"),
    controller.regularizationRequest
);

router.put(
    "/:id/approve-regularization",
    authenticate,
    authorizePermission("ATTENDANCE_APPROVE"),
    controller.approveRegularization
);

router.put(
    "/:id/reject-regularization",
    authenticate,
    authorizePermission("ATTENDANCE_APPROVE"),
    controller.rejectRegularization
);

module.exports = router;