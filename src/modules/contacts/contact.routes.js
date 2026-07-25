const express = require("express");

const router = express.Router();

const controller = require("./contact.controller");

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
    authorizePermission("CONTACTS_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("CONTACTS_DELETE"),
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
    authorizePermission("CONTACTS_READ"),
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
    authorizePermission("CONTACTS_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:contactNumber",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findByContactNumber
);

router.get(
    "/mobile/:mobile",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findByMobile
);

router.get(
    "/email/:email",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findByEmail
);

router.get(
    "/company/:companyId",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findByCompany
);

router.get(
    "/branch/:branchId",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findByBranch
);

router.get(
    "/owner/:ownerId",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findByOwner
);

router.get(
    "/account/:accountId",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.findByAccount
);

/*
|--------------------------------------------------------------------------
| Birthdays & Anniversaries
|--------------------------------------------------------------------------
*/

router.get(
    "/birthdays",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.birthdayList
);

router.get(
    "/anniversaries",
    authenticate,
    authorizePermission("CONTACTS_READ"),
    controller.anniversaryList
);

/*
|--------------------------------------------------------------------------
| Customer Actions
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/assign-owner",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.assignOwner
);

router.put(
    "/:id/activate",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.activate
);

router.put(
    "/:id/deactivate",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.deactivate
);

router.put(
    "/:id/block",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.block
);

router.put(
    "/:id/credit-limit",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.updateCreditLimit
);

router.put(
    "/:id/outstanding",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.updateOutstanding
);

router.put(
    "/:id/total-sales",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.updateTotalSales
);

router.put(
    "/:id/account",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.assignAccount
);

/*
|--------------------------------------------------------------------------
| External Integrations
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/zoho",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.updateZohoContactId
);

router.put(
    "/:id/shopify",
    authenticate,
    authorizePermission("CONTACTS_UPDATE"),
    controller.updateShopifyCustomerId
);

module.exports = router;