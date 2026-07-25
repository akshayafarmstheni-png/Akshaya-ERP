const express = require("express");

const router = express.Router();

const controller = require("./payroll.controller");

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
    authorizePermission("PAYROLL_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.statistics
);

router.get(
    "/pending",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.pendingPayroll
);

router.get(
    "/paid",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.paidPayroll
);

router.get(
    "/monthly",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.monthlyPayroll
);

router.get(
    "/register",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.payrollRegister
);

router.get(
    "/bank-transfer",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.bankTransferReport
);

router.get(
    "/statutory",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.statutoryReport
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:payrollNumber",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.findByPayrollNumber
);

router.get(
    "/employee/:employeeId",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.findByEmployee
);

router.get(
    "/employee/:employeeId/history",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.payrollHistory
);

router.get(
    "/:id/payslip",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.payslip
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("PAYROLL_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("PAYROLL_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("PAYROLL_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("PAYROLL_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("PAYROLL_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Payroll Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/generate",
    authenticate,
    authorizePermission("PAYROLL_GENERATE"),
    controller.generatePayroll
);

router.put(
    "/:id/approve",
    authenticate,
    authorizePermission("PAYROLL_APPROVE"),
    controller.approve
);

router.put(
    "/:id/pay",
    authenticate,
    authorizePermission("PAYROLL_PAY"),
    controller.markAsPaid
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("PAYROLL_CANCEL"),
    controller.cancel
);

module.exports = router;