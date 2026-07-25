const express = require("express");

const router = express.Router();

const controller = require("./salesOrder.controller");

const { authenticate } = require("../../middleware/auth.middleware");
const { authorizePermission } = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| Search & Dashboard (Place before /:id)
|--------------------------------------------------------------------------
*/

router.get(
    "/search",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.search
);

router.get(
    "/dashboard/statistics",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

router.get(
    "/reports/pending-approval",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.pendingApproval
);

router.get(
    "/reports/maker-queue",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.makerQueue
);

router.get(
    "/reports/checker-queue",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.checkerQueue
);

router.get(
    "/reports/approver-queue",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.approverQueue
);

router.get(
    "/reports/pending-delivery",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.pendingDelivery
);

router.get(
    "/reports/pending-invoice",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.pendingInvoice
);

router.get(
    "/reports/unpaid",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.unpaidOrders
);

router.get(
    "/reports/paid",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.paidOrders
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:orderNumber",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.findBySalesOrderNumber
);

router.get(
    "/customer/:customerId",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.findByCustomer
);

router.get(
    "/account/:accountId",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.findByAccount
);

router.get(
    "/salesperson/:employeeId",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.findBySalesPerson
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("SALES_ORDER_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("SALES_ORDER_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("SALES_ORDER_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("SALES_ORDER_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("SALES_ORDER_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Approval Workflow
|--------------------------------------------------------------------------
*/

router.put("/:id/maker-approve", authenticate, authorizePermission("SALES_ORDER_MAKER"), controller.makerApprove);
router.put("/:id/checker-approve", authenticate, authorizePermission("SALES_ORDER_CHECKER"), controller.checkerApprove);
router.put("/:id/final-approve", authenticate, authorizePermission("SALES_ORDER_APPROVER"), controller.finalApprove);
router.put("/:id/reject", authenticate, authorizePermission("SALES_ORDER_APPROVER"), controller.reject);

/*
|--------------------------------------------------------------------------
| Order Status
|--------------------------------------------------------------------------
*/

router.put("/:id/confirm", authenticate, authorizePermission("SALES_ORDER_UPDATE"), controller.confirmOrder);
router.put("/:id/cancel", authenticate, authorizePermission("SALES_ORDER_UPDATE"), controller.cancelOrder);

/*
|--------------------------------------------------------------------------
| Payment
|--------------------------------------------------------------------------
*/

router.put("/:id/payment-status", authenticate, authorizePermission("PAYMENT_UPDATE"), controller.updatePaymentStatus);

/*
|--------------------------------------------------------------------------
| Invoice
|--------------------------------------------------------------------------
*/

router.put("/:id/invoice-created", authenticate, authorizePermission("INVOICE_CREATE"), controller.invoiceCreated);

/*
|--------------------------------------------------------------------------
| Delivery
|--------------------------------------------------------------------------
*/

router.put("/:id/assign-delivery", authenticate, authorizePermission("DELIVERY_ASSIGN"), controller.assignDelivery);
router.put("/:id/out-for-delivery", authenticate, authorizePermission("DELIVERY_UPDATE"), controller.outForDelivery);
router.put("/:id/delivered", authenticate, authorizePermission("DELIVERY_UPDATE"), controller.delivered);

/*
|--------------------------------------------------------------------------
| Integration
|--------------------------------------------------------------------------
*/

router.put("/:id/zoho", authenticate, authorizePermission("SALES_ORDER_UPDATE"), controller.updateZohoSalesOrderId);
router.put("/:id/shopify", authenticate, authorizePermission("SALES_ORDER_UPDATE"), controller.updateShopifyOrderId);

module.exports = router;