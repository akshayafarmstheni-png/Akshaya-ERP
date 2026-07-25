const express = require("express");

const router = express.Router();

const controller = require("./batch.controller");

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
    authorizePermission("BATCH_READ"),
    controller.statistics
);

router.get(
    "/search",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.search
);

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

router.get(
    "/expired",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.expiredBatches
);

router.get(
    "/recalled",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.recalledBatches
);

router.get(
    "/traceability/:batchNumber",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.batchTraceability
);

router.get(
    "/genealogy/:productId",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.productGenealogy
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:batchNumber",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.findByBatchNumber
);

router.get(
    "/lot/:lotNumber",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.findByLotNumber
);

router.get(
    "/product/:productId",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.findByProduct
);

router.get(
    "/warehouse/:warehouseId",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.findByWarehouse
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("BATCH_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("BATCH_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("BATCH_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("BATCH_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("BATCH_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Allocation
|--------------------------------------------------------------------------
*/

router.post(
    "/allocate",
    authenticate,
    authorizePermission("BATCH_ALLOCATE"),
    controller.allocateBatch
);

router.put(
    "/:id/reserve",
    authenticate,
    authorizePermission("BATCH_ALLOCATE"),
    controller.reserveBatch
);

router.put(
    "/:id/release",
    authenticate,
    authorizePermission("BATCH_ALLOCATE"),
    controller.releaseReservation
);

router.put(
    "/:id/issue",
    authenticate,
    authorizePermission("BATCH_ISSUE"),
    controller.issueBatch
);

router.put(
    "/:id/receive-return",
    authenticate,
    authorizePermission("BATCH_RECEIVE"),
    controller.receiveReturnedBatch
);

/*
|--------------------------------------------------------------------------
| Status Management
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/recall",
    authenticate,
    authorizePermission("BATCH_RECALL"),
    controller.recallBatch
);

router.put(
    "/:id/block",
    authenticate,
    authorizePermission("BATCH_BLOCK"),
    controller.blockBatch
);

router.put(
    "/:id/unblock",
    authenticate,
    authorizePermission("BATCH_BLOCK"),
    controller.unblockBatch
);

module.exports = router;