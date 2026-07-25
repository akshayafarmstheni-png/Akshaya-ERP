const express = require("express");

const router = express.Router();

const controller = require("./asset.controller");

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
    authorizePermission("ASSET_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.statistics
);

router.get(
    "/available",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.availableAssets
);

router.get(
    "/assigned",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.assignedAssets
);

router.get(
    "/maintenance-due",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.maintenanceDueAssets
);

router.get(
    "/warranty-expiring",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.warrantyExpiring
);

router.get(
    "/register",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.assetRegister
);

router.get(
    "/depreciation-report",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.depreciationReport
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:assetNumber",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.findByAssetNumber
);

router.get(
    "/serial/:serialNumber",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.findBySerialNumber
);

router.get(
    "/employee/:employeeId",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.findByEmployee
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("ASSET_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("ASSET_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("ASSET_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("ASSET_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("ASSET_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Asset Lifecycle
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/assign",
    authenticate,
    authorizePermission("ASSET_ASSIGN"),
    controller.assignAsset
);

router.put(
    "/:id/return",
    authenticate,
    authorizePermission("ASSET_RETURN"),
    controller.returnAsset
);

router.put(
    "/:id/transfer",
    authenticate,
    authorizePermission("ASSET_TRANSFER"),
    controller.transferAsset
);

router.put(
    "/:id/schedule-maintenance",
    authenticate,
    authorizePermission("ASSET_MAINTENANCE"),
    controller.scheduleMaintenance
);

router.put(
    "/:id/complete-maintenance",
    authenticate,
    authorizePermission("ASSET_MAINTENANCE"),
    controller.completeMaintenance
);

router.put(
    "/:id/dispose",
    authenticate,
    authorizePermission("ASSET_DISPOSE"),
    controller.disposeAsset
);

module.exports = router;