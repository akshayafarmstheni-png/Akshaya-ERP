const express = require("express");

const router = express.Router();

const controller = require("./invoice.controller");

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
    authorizePermission("INVOICE_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("INVOICE_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:invoiceNumber",
    authenticate,
    authorizePermission("INVOICE_READ"),
    controller.findByInvoiceNumber
);

router.get(
    "/customer/:customerId",
    authenticate,
    authorizePermission("INVOICE_READ"),
    controller.findByCustomer
);

router.get(
    "/sales-order/:salesOrderId",
    authenticate,
    authorizePermission("INVOICE_READ"),
    controller.findBySalesOrder
);

router.get(
    "/payment/:paymentId",
    authenticate,
    authorizePermission("INVOICE_READ"),
    controller.findByPayment
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("INVOICE_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("INVOICE_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("INVOICE_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("INVOICE_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("INVOICE_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("INVOICE_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Invoice Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/approve",
    authenticate,
    authorizePermission("INVOICE_APPROVER"),
    controller.approveInvoice
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("INVOICE_APPROVER"),
    controller.cancelInvoice
);

router.put(
    "/:id/mark-sent",
    authenticate,
    authorizePermission("INVOICE_UPDATE"),
    controller.markAsSent
);

router.put(
    "/:id/mark-paid",
    authenticate,
    authorizePermission("INVOICE_UPDATE"),
    controller.markAsPaid
);

/*
|--------------------------------------------------------------------------
| PDF Generation
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/generate-pdf",
    authenticate,
    authorizePermission("INVOICE_UPDATE"),
    controller.generatePdf
);

/*
|--------------------------------------------------------------------------
| Zoho Integration
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/zoho",
    authenticate,
    authorizePermission("INVOICE_UPDATE"),
    controller.updateZohoInvoiceId
);

/*
|--------------------------------------------------------------------------
| Tally Integration
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/tally",
    authenticate,
    authorizePermission("INVOICE_UPDATE"),
    controller.updateTallyVoucherId
);

module.exports = router;