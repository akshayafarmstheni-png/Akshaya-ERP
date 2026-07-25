const express = require("express");

const router = express.Router();

const controller = require("./purchaseOrder.controller");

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
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:purchaseOrderNumber",
    authenticate,
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.findByPurchaseOrderNumber
);

router.get(
    "/vendor/:vendorId",
    authenticate,
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.findByVendor
);

router.get(
    "/status/:status",
    authenticate,
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.findByStatus
);

router.get(
    "/pending-receipts",
    authenticate,
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.pendingReceipts
);

router.get(
    "/received-orders",
    authenticate,
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.receivedOrders
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("PURCHASE_ORDER_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("PURCHASE_ORDER_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("PURCHASE_ORDER_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("PURCHASE_ORDER_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("PURCHASE_ORDER_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/approve",
    authenticate,
    authorizePermission("PURCHASE_ORDER_APPROVER"),
    controller.approvePurchaseOrder
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("PURCHASE_ORDER_APPROVER"),
    controller.cancelPurchaseOrder
);

router.put(
    "/:id/partial-receipt",
    authenticate,
    authorizePermission("PURCHASE_ORDER_UPDATE"),
    controller.markPartiallyReceived
);

router.put(
    "/:id/receive",
    authenticate,
    authorizePermission("PURCHASE_ORDER_UPDATE"),
    controller.markReceived
);

/*
|--------------------------------------------------------------------------
| Integration
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/zoho",
    authenticate,
    authorizePermission("PURCHASE_ORDER_UPDATE"),
    controller.updateZohoPurchaseOrderId
);

router.put(
    "/:id/tally",
    authenticate,
    authorizePermission("PURCHASE_ORDER_UPDATE"),
    controller.updateTallyVoucherId
);

module.exports = router;