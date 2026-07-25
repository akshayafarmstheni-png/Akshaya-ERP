const express = require("express");

const router = express.Router();

const controller = require("./delivery.controller");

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
    authorizePermission("DELIVERY_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.statistics
);

router.get(
    "/today",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.todaysDeliveries
);

router.get(
    "/pending",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.pendingDeliveries
);

router.get(
    "/out-for-delivery",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.outForDelivery
);

router.get(
    "/delivered",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.delivered
);

router.get(
    "/failed",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.failed
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:deliveryNumber",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.findByDeliveryNumber
);

router.get(
    "/sales-order/:salesOrderId",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.findBySalesOrder
);

router.get(
    "/customer/:customerId",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.findByCustomer
);

router.get(
    "/delivery-boy/:employeeId",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.findByDeliveryBoy
);

router.get(
    "/route/:routeName",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.findByRoute
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("DELIVERY_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("DELIVERY_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("DELIVERY_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("DELIVERY_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("DELIVERY_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Delivery Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/assign-delivery-boy",
    authenticate,
    authorizePermission("DELIVERY_ASSIGN"),
    controller.assignDeliveryBoy
);

router.put(
    "/:id/dispatch",
    authenticate,
    authorizePermission("DELIVERY_DISPATCH"),
    controller.dispatch
);

router.put(
    "/:id/start",
    authenticate,
    authorizePermission("DELIVERY_UPDATE"),
    controller.startDelivery
);

router.put(
    "/:id/delivered",
    authenticate,
    authorizePermission("DELIVERY_COMPLETE"),
    controller.markDelivered
);

router.put(
    "/:id/failed",
    authenticate,
    authorizePermission("DELIVERY_COMPLETE"),
    controller.markFailed
);

router.put(
    "/:id/return",
    authenticate,
    authorizePermission("DELIVERY_UPDATE"),
    controller.returnToWarehouse
);

router.put(
    "/:id/verify-otp",
    authenticate,
    authorizePermission("DELIVERY_COMPLETE"),
    controller.verifyOTP
);

router.put(
    "/:id/upload-proof",
    authenticate,
    authorizePermission("DELIVERY_COMPLETE"),
    controller.uploadProof
);

router.put(
    "/:id/location",
    authenticate,
    authorizePermission("DELIVERY_UPDATE"),
    controller.updateLocation
);

router.put(
    "/:id/assign-route",
    authenticate,
    authorizePermission("DELIVERY_ASSIGN"),
    controller.assignRoute
);

module.exports = router;