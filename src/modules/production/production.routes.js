const express = require("express");

const router = express.Router();

const controller = require("./production.controller");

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
    authorizePermission("PRODUCTION_READ"),
    controller.statistics
);

router.get(
    "/search",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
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
    authorizePermission("PRODUCTION_READ"),
    controller.productionRegister
);

router.get(
    "/daily",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.dailyProduction
);

router.get(
    "/material-consumption",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.materialConsumption
);

router.get(
    "/wastage",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.wastageReport
);

router.get(
    "/production-cost",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.productionCostSummary
);

router.get(
    "/batch/:batchNumber",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.batchTraceability
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:productionNumber",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.findByProductionNumber
);

router.get(
    "/product/:productId",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.findByProduct
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("PRODUCTION_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("PRODUCTION_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("PRODUCTION_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("PRODUCTION_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("PRODUCTION_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Production Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/start",
    authenticate,
    authorizePermission("PRODUCTION_START"),
    controller.startProduction
);

router.put(
    "/:id/complete",
    authenticate,
    authorizePermission("PRODUCTION_COMPLETE"),
    controller.completeProduction
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("PRODUCTION_CANCEL"),
    controller.cancelProduction
);

/*
|--------------------------------------------------------------------------
| Quality Control
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/qc-approve",
    authenticate,
    authorizePermission("QC_APPROVE"),
    controller.approveQC
);

router.put(
    "/:id/qc-reject",
    authenticate,
    authorizePermission("QC_APPROVE"),
    controller.rejectQC
);

/*
|--------------------------------------------------------------------------
| Inventory Integration
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/consume-material",
    authenticate,
    authorizePermission("INVENTORY_UPDATE"),
    controller.consumeRawMaterials
);

router.put(
    "/:id/receive-finished",
    authenticate,
    authorizePermission("INVENTORY_UPDATE"),
    controller.receiveFinishedGoods
);

module.exports = router;