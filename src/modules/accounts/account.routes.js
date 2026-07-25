const express = require("express");

const router = express.Router();

const controller = require("./account.controller");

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
    authorizePermission("ACCOUNTS_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("ACCOUNTS_DELETE"),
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
    authorizePermission("ACCOUNTS_READ"),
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
    authorizePermission("ACCOUNTS_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:accountNumber",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.findByAccountNumber
);

router.get(
    "/name/:accountName",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.findByAccountName
);

router.get(
    "/gst/:gstNumber",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.findByGST
);

router.get(
    "/company/:companyId",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.findByCompany
);

router.get(
    "/branch/:branchId",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.findByBranch
);

router.get(
    "/owner/:ownerId",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.findByOwner
);

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

router.get(
    "/reports/active",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.activeAccounts
);

router.get(
    "/reports/blocked",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.blockedAccounts
);

router.get(
    "/reports/outstanding",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.outstandingAccounts
);

router.get(
    "/reports/credit-limit",
    authenticate,
    authorizePermission("ACCOUNTS_READ"),
    controller.creditLimitExceeded
);

/*
|--------------------------------------------------------------------------
| Owner & Status
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/assign-owner",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.assignOwner
);

router.put(
    "/:id/activate",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.activate
);

router.put(
    "/:id/deactivate",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.deactivate
);

router.put(
    "/:id/block",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.block
);

/*
|--------------------------------------------------------------------------
| Financial
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/credit-limit",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.updateCreditLimit
);

router.put(
    "/:id/outstanding",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.updateOutstanding
);

router.put(
    "/:id/total-sales",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.updateTotalSales
);

/*
|--------------------------------------------------------------------------
| Integrations
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/zoho",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.updateZohoAccountId
);

router.put(
    "/:id/shopify",
    authenticate,
    authorizePermission("ACCOUNTS_UPDATE"),
    controller.updateShopifyCompanyId
);

module.exports = router;