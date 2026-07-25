const express = require("express");

const router = express.Router();

const controller = require("./mrp.controller");

const { authenticate } = require("../../middleware/auth.middleware");
const { authorizePermission } = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| Dashboard
|--------------------------------------------------------------------------
*/

router.get(
    "/statistics",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.statistics
);

router.get(
    "/search",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.search
);

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

router.get(
    "/register",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.mrpRegister
);

router.get(
    "/shortage-report",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.shortageReport
);

router.get(
    "/purchase-requirement-report",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.purchaseRequirementReport
);

router.get(
    "/reserved-materials",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.reservedMaterials
);

router.get(
    "/inventory-allocation",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.inventoryAllocation
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:mrpNumber",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.findByMRPNumber
);

router.get(
    "/production/:productionId",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.findByProduction
);

router.get(
    "/product/:productId",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.findByFinishedProduct
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("MRP_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("MRP_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("MRP_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("MRP_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("MRP_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Planning
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/check-availability",
    authenticate,
    authorizePermission("MRP_EXECUTE"),
    controller.checkMaterialAvailability
);

router.put(
    "/:id/reserve-materials",
    authenticate,
    authorizePermission("MRP_EXECUTE"),
    controller.reserveMaterials
);

router.post(
    "/:id/create-purchase-requisition",
    authenticate,
    authorizePermission("PURCHASE_CREATE"),
    controller.createPurchaseRequisition
);

router.put(
    "/:id/complete",
    authenticate,
    authorizePermission("MRP_EXECUTE"),
    controller.completeMRP
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("MRP_EXECUTE"),
    controller.cancelMRP
);

module.exports = router;