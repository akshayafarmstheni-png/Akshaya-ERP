const express = require("express");

const router = express.Router();

const controller = require("./bom.controller");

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
    authorizePermission("BOM_READ"),
    controller.statistics
);

router.get(
    "/search",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.search
);

/*
|--------------------------------------------------------------------------
| Reports & Analysis
|--------------------------------------------------------------------------
*/

router.get(
    "/yield-analysis",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.yieldAnalysis
);

router.get(
    "/material-requirement/:productId",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.materialRequirement
);

router.get(
    "/validate-production/:productId",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.validateForProduction
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:bomNumber",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.findByBOMNumber
);

router.get(
    "/product/:productId",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.findByFinishedProduct
);

router.get(
    "/product/:productId/active",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.findActiveBOM
);

router.get(
    "/production-type/:productionType",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.findByProductionType
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("BOM_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("BOM_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("BOM_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("BOM_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("BOM_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Lifecycle
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/activate",
    authenticate,
    authorizePermission("BOM_APPROVE"),
    controller.activateBOM
);

router.put(
    "/:id/deactivate",
    authenticate,
    authorizePermission("BOM_APPROVE"),
    controller.deactivateBOM
);

/*
|--------------------------------------------------------------------------
| Approval Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/approve",
    authenticate,
    authorizePermission("BOM_APPROVE"),
    controller.approveBOM
);

router.put(
    "/:id/reject",
    authenticate,
    authorizePermission("BOM_APPROVE"),
    controller.rejectBOM
);

/*
|--------------------------------------------------------------------------
| Version Management
|--------------------------------------------------------------------------
*/

router.post(
    "/:id/clone",
    authenticate,
    authorizePermission("BOM_CREATE"),
    controller.cloneBOM
);

module.exports = router;