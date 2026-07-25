const express = require("express");

const router = express.Router();

const controller = require("./product.controller");

const {
    authenticate
} = require("../../middleware/auth.middleware");

const {
    authorizePermission
} = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("PRODUCTS_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("PRODUCTS_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

router.get(
    "/search/list",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.search
);

/*
|--------------------------------------------------------------------------
| Dashboard
|--------------------------------------------------------------------------
*/

router.get(
    "/dashboard/statistics",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/code/:productCode",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.findByProductCode
);

router.get(
    "/sku/:sku",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.findBySKU
);

router.get(
    "/barcode/:barcode",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.findByBarcode
);

router.get(
    "/category/:categoryId",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.findByCategory
);

router.get(
    "/brand/:brandId",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.findByBrand
);

router.get(
    "/warehouse/:warehouseId",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.findByWarehouse
);

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

router.get(
    "/reports/active",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.activeProducts
);

router.get(
    "/reports/inactive",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.inactiveProducts
);

router.get(
    "/reports/low-stock",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.lowStockProducts
);

router.get(
    "/reports/out-of-stock",
    authenticate,
    authorizePermission("PRODUCTS_READ"),
    controller.outOfStockProducts
);

/*
|--------------------------------------------------------------------------
| Status
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/activate",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.activate
);

router.put(
    "/:id/deactivate",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.deactivate
);

/*
|--------------------------------------------------------------------------
| Inventory
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/stock-in",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.stockIn
);

router.put(
    "/:id/stock-out",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.stockOut
);

router.put(
    "/:id/adjust-stock",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.adjustStock
);

/*
|--------------------------------------------------------------------------
| Pricing
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/selling-price",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.updateSellingPrice
);

router.put(
    "/:id/purchase-price",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.updatePurchasePrice
);

router.put(
    "/:id/mrp",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.updateMRP
);

/*
|--------------------------------------------------------------------------
| Tax
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/gst",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.updateGST
);

router.put(
    "/:id/hsn",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.updateHSN
);

/*
|--------------------------------------------------------------------------
| External Integrations
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/zoho",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.updateZohoItemId
);

router.put(
    "/:id/shopify",
    authenticate,
    authorizePermission("PRODUCTS_UPDATE"),
    controller.updateShopifyProductId
);

module.exports = router;