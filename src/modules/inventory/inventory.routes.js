const express = require("express");

const router = express.Router();

const controller = require("./inventory.controller");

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
    authorizePermission("INVENTORY_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.statistics
);

router.get(
    "/stock-valuation",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.stockValuation
);

router.get(
    "/low-stock",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.lowStock
);

router.get(
    "/out-of-stock",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.outOfStock
);

router.get(
    "/expiring-products",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.expiringProducts
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/product/:productId",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.findByProduct
);

router.get(
    "/warehouse/:warehouseId",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.findByWarehouse
);

router.get(
    "/batch/:batchNumber",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.findByBatch
);

router.get(
    "/lot/:lotNumber",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.findByLot
);

router.get(
    "/ledger/:productId",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.stockLedger
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("INVENTORY_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("INVENTORY_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("INVENTORY_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("INVENTORY_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("INVENTORY_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Stock Transactions
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/stock-in",
    authenticate,
    authorizePermission("INVENTORY_STOCK_IN"),
    controller.stockIn
);

router.put(
    "/:id/stock-out",
    authenticate,
    authorizePermission("INVENTORY_STOCK_OUT"),
    controller.stockOut
);

router.put(
    "/:id/adjustment",
    authenticate,
    authorizePermission("INVENTORY_ADJUST"),
    controller.stockAdjustment
);

router.put(
    "/:id/transfer",
    authenticate,
    authorizePermission("INVENTORY_TRANSFER"),
    controller.transferStock
);

module.exports = router;