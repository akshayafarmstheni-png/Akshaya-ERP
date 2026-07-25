const express = require("express");

const router = express.Router();

const controller = require("./warehouse.controller");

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
    authorizePermission("WAREHOUSE_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.statistics
);

router.get(
    "/capacity-report",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.capacityReport
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/active",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.activeWarehouses
);

router.get(
    "/temperature-controlled",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.temperatureControlled
);

router.get(
    "/branch/:branchId",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.findByBranch
);

router.get(
    "/code/:warehouseCode",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.findByWarehouseCode
);

router.get(
    "/name/:warehouseName",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.findByWarehouseName
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("WAREHOUSE_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("WAREHOUSE_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("WAREHOUSE_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("WAREHOUSE_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("WAREHOUSE_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Warehouse Status
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/activate",
    authenticate,
    authorizePermission("WAREHOUSE_UPDATE"),
    controller.activateWarehouse
);

router.put(
    "/:id/deactivate",
    authenticate,
    authorizePermission("WAREHOUSE_UPDATE"),
    controller.deactivateWarehouse
);

router.put(
    "/:id/maintenance",
    authenticate,
    authorizePermission("WAREHOUSE_UPDATE"),
    controller.maintenanceMode
);

/*
|--------------------------------------------------------------------------
| Capacity Management
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/capacity",
    authenticate,
    authorizePermission("WAREHOUSE_UPDATE"),
    controller.updateCapacity
);

router.put(
    "/:id/increase-capacity",
    authenticate,
    authorizePermission("WAREHOUSE_UPDATE"),
    controller.increaseCapacity
);

router.put(
    "/:id/decrease-capacity",
    authenticate,
    authorizePermission("WAREHOUSE_UPDATE"),
    controller.decreaseCapacity
);

module.exports = router;