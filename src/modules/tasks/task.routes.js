const express = require("express");

const router = express.Router();

const controller = require("./task.controller");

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
    authorizePermission("TASK_READ"),
    controller.search
);

router.get(
    "/statistics",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.statistics
);

router.get(
    "/today",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.todaysTasks
);

router.get(
    "/upcoming",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.upcomingTasks
);

router.get(
    "/pending",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.pendingTasks
);

router.get(
    "/in-progress",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.inProgressTasks
);

router.get(
    "/completed",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.completedTasks
);

router.get(
    "/overdue",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.overdueTasks
);

router.get(
    "/workload/:employeeId",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.workload
);

/*
|--------------------------------------------------------------------------
| Lookup
|--------------------------------------------------------------------------
*/

router.get(
    "/number/:taskNumber",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.findByTaskNumber
);

router.get(
    "/employee/:employeeId",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.findByEmployee
);

router.get(
    "/assigned-by/:employeeId",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.findAssignedBy
);

router.get(
    "/department/:departmentId",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.findByDepartment
);

router.get(
    "/activity/:activityId",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.findByActivity
);

router.get(
    "/project/:projectId",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.findByProject
);

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("TASK_CREATE"),
    controller.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("TASK_READ"),
    controller.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("TASK_UPDATE"),
    controller.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("TASK_UPDATE"),
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("TASK_DELETE"),
    controller.delete
);

/*
|--------------------------------------------------------------------------
| Workflow
|--------------------------------------------------------------------------
*/

router.put(
    "/:id/assign",
    authenticate,
    authorizePermission("TASK_ASSIGN"),
    controller.assignTask
);

router.put(
    "/:id/reassign",
    authenticate,
    authorizePermission("TASK_ASSIGN"),
    controller.reassignTask
);

router.put(
    "/:id/start",
    authenticate,
    authorizePermission("TASK_UPDATE"),
    controller.startTask
);

router.put(
    "/:id/progress",
    authenticate,
    authorizePermission("TASK_UPDATE"),
    controller.updateProgress
);

router.put(
    "/:id/complete",
    authenticate,
    authorizePermission("TASK_COMPLETE"),
    controller.completeTask
);

router.put(
    "/:id/cancel",
    authenticate,
    authorizePermission("TASK_UPDATE"),
    controller.cancelTask
);

router.put(
    "/:id/hold",
    authenticate,
    authorizePermission("TASK_UPDATE"),
    controller.holdTask
);

router.put(
    "/:id/resume",
    authenticate,
    authorizePermission("TASK_UPDATE"),
    controller.resumeTask
);

router.put(
    "/:id/hours",
    authenticate,
    authorizePermission("TASK_UPDATE"),
    controller.updateActualHours
);

module.exports = router;