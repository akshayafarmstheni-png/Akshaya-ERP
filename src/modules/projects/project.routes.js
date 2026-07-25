const express = require("express");

const router = express.Router();

const controller = require("./project.controller");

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
    authorizePermission("PROJECT_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.statistics
);

router.get(
    "/planned",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.plannedProjects
);

router.get(
    "/active",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.activeProjects
);

router.get(
    "/on-hold",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.onHoldProjects
);

router.get(
    "/completed",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.completedProjects
);

router.get(
    "/cancelled",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.cancelledProjects
);

router.get(
    "/overdue",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.overdueProjects
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:projectNumber",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.findByProjectNumber
);

router.get(
    "/manager/:managerId",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.findByManager
);

router.get(
    "/customer/:customerId",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.findByCustomer
);

router.get(
    "/employee/:employeeId",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.findByEmployee
);

router.get(
    "/name",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.findByProjectName
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("PROJECT_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("PROJECT_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Team Management
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/add-member",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.addMember
);

router.put(
    "/:id/remove-member",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.removeMember
);

/*
|--------------------------------------------------------------------------
| Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/start",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.startProject
);

router.put(
    "/:id/hold",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.holdProject
);

router.put(
    "/:id/resume",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.resumeProject
);

router.put(
    "/:id/complete",
    authenticate,
    authorizePermission("PROJECT_COMPLETE"),
    controller.completeProject
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.cancelProject
);

/*
|--------------------------------------------------------------------------
| Progress & Financials
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/progress",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.updateProgress
);

router.put(
    "/:id/budget",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.updateBudget
);

router.put(
    "/:id/estimated-cost",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.updateEstimatedCost
);

router.put(
    "/:id/actual-cost",
    authenticate,
    authorizePermission("PROJECT_UPDATE"),
    controller.updateActualCost
);

router.get(
    "/:id/cost-summary",
    authenticate,
    authorizePermission("PROJECT_READ"),
    controller.costSummary
);

module.exports = router;