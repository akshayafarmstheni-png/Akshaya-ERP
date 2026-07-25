const express = require("express");

const router = express.Router();

const controller = require("./lead.controller");

const { authenticate } = require("../../middleware/auth.middleware");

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
    authorizePermission("LEADS_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("LEADS_DELETE"),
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
    authorizePermission("LEADS_READ"),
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
    authorizePermission("LEADS_READ"),
    controller.statistics
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:leadNumber",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findByLeadNumber
);

router.get(
    "/zoho/:zohoLeadId",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findByZohoLeadId
);

router.get(
    "/owner/:ownerId",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findByOwner
);

router.get(
    "/company/:companyId",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findByCompany
);

router.get(
    "/branch/:branchId",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findByBranch
);

router.get(
    "/status/:status",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findByStatus
);

router.get(
    "/source/:source",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.findBySource
);

/*
|--------------------------------------------------------------------------
| Follow-up
|--------------------------------------------------------------------------
*/

router.get(
    "/followups/today",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.todayFollowups
);

router.get(
    "/followups/upcoming",
    authenticate,
    authorizePermission("LEADS_READ"),
    controller.upcomingFollowups
);

router.put(
    "/:id/followup",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.scheduleFollowup
);

/*
|--------------------------------------------------------------------------
| Assignment
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/assign",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.assignLead
);

/*
|--------------------------------------------------------------------------
| Status
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/status",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.updateStatus
);

router.put(
    "/:id/contacted",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.markContacted
);

router.put(
    "/:id/lost",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.markLost
);

router.put(
    "/:id/junk",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.markJunk
);

/*
|--------------------------------------------------------------------------
| Conversion
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/convert",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.convertLead
);

/*
|--------------------------------------------------------------------------
| Zoho CRM
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/zoho",
    authenticate,
    authorizePermission("LEADS_UPDATE"),
    controller.updateZohoLeadId
);

module.exports = router;