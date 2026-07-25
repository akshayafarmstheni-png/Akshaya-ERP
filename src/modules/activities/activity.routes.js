const express = require("express");

const router = express.Router();

const controller = require("./activity.controller");

const { authenticate } = require("../../middleware/auth.middleware");
const { authorizePermission } = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| Dashboard & Search
|--------------------------------------------------------------------------
*/

router.get(
    "/search",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.statistics
);

router.get(
    "/today",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.todaysActivities
);

router.get(
    "/upcoming",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.upcomingActivities
);

router.get(
    "/open",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.openActivities
);

router.get(
    "/in-progress",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.inProgressActivities
);

router.get(
    "/completed",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.completedActivities
);

router.get(
    "/overdue",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.overdueActivities
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:activityNumber",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.findByActivityNumber
);

router.get(
    "/lead/:leadId",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.findByLead
);

router.get(
    "/contact/:contactId",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.findByContact
);

router.get(
    "/account/:accountId",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.findByAccount
);

router.get(
    "/employee/:employeeId",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.findByAssignedEmployee
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("ACTIVITY_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("ACTIVITY_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("ACTIVITY_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("ACTIVITY_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("ACTIVITY_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Activity Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/assign",
    authenticate,
    authorizePermission("ACTIVITY_ASSIGN"),
    controller.assignEmployee
);

router.put(
    "/:id/start",
    authenticate,
    authorizePermission("ACTIVITY_UPDATE"),
    controller.startActivity
);

router.put(
    "/:id/complete",
    authenticate,
    authorizePermission("ACTIVITY_COMPLETE"),
    controller.completeActivity
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("ACTIVITY_UPDATE"),
    controller.cancelActivity
);

router.put(
    "/:id/overdue",
    authenticate,
    authorizePermission("ACTIVITY_UPDATE"),
    controller.markOverdue
);

router.put(
    "/:id/follow-up",
    authenticate,
    authorizePermission("ACTIVITY_UPDATE"),
    controller.scheduleFollowUp
);

router.put(
    "/:id/reminder",
    authenticate,
    authorizePermission("ACTIVITY_UPDATE"),
    controller.markReminderSent
);

module.exports = router;