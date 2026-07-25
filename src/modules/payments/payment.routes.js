const express = require("express");

const router = express.Router();

const controller = require("./payment.controller");

const { authenticate } = require("../../middleware/auth.middleware");
const { authorizePermission } = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| Search & Dashboard
|--------------------------------------------------------------------------
*/

router.get(
    "/search",
    authenticate,
    authorizePermission("PAYMENT_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("PAYMENT_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:paymentNumber",
    authenticate,
    authorizePermission("PAYMENT_READ"),
    controller.findByPaymentNumber
);

router.get(
    "/sales-order/:salesOrderId",
    authenticate,
    authorizePermission("PAYMENT_READ"),
    controller.findBySalesOrder
);

router.get(
    "/customer/:customerId",
    authenticate,
    authorizePermission("PAYMENT_READ"),
    controller.findByCustomer
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("PAYMENT_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("PAYMENT_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("PAYMENT_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("PAYMENT_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("PAYMENT_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("PAYMENT_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Maker → Checker → Approver Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/verify",
    authenticate,
    authorizePermission("PAYMENT_CHECKER"),
    controller.verifyPayment
);

router.put(
    "/:id/approve",
    authenticate,
    authorizePermission("PAYMENT_APPROVER"),
    controller.approvePayment
);

router.put(
    "/:id/reject",
    authenticate,
    authorizePermission("PAYMENT_APPROVER"),
    controller.rejectPayment
);

/*
|--------------------------------------------------------------------------
| Receipt
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/generate-receipt",
    authenticate,
    authorizePermission("PAYMENT_UPDATE"),
    controller.generateReceipt
);

/*
|--------------------------------------------------------------------------
| Integration
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/zoho",
    authenticate,
    authorizePermission("PAYMENT_UPDATE"),
    controller.updateZohoPaymentId
);

router.put(
    "/:id/tally",
    authenticate,
    authorizePermission("PAYMENT_UPDATE"),
    controller.updateTallyVoucherId
);

module.exports = router;