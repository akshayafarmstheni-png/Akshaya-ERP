const taskService = require("./task.service");

class TaskController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const task = await taskService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Task created successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const tasks = await taskService.findAll(req.query);

            return res.json({
                success: true,
                data: tasks
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const task = await taskService.findById(req.params.id);

            return res.json({
                success: true,
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const task = await taskService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Task updated successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await taskService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Task deleted successfully."
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByTaskNumber(req, res, next) {

        try {

            const task = await taskService.findByTaskNumber(
                req.params.taskNumber
            );

            return res.json({
                success: true,
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async findByEmployee(req, res, next) {

        try {

            const tasks = await taskService.findByEmployee(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: tasks
            });

        } catch (error) {

            next(error);

        }

    }

    async findAssignedBy(req, res, next) {

        try {

            const tasks = await taskService.findAssignedBy(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: tasks
            });

        } catch (error) {

            next(error);

        }

    }

    async findByDepartment(req, res, next) {

        try {

            const tasks = await taskService.findByDepartment(
                req.params.departmentId
            );

            return res.json({
                success: true,
                data: tasks
            });

        } catch (error) {

            next(error);

        }

    }

    async findByActivity(req, res, next) {

        try {

            const tasks = await taskService.findByActivity(
                req.params.activityId
            );

            return res.json({
                success: true,
                data: tasks
            });

        } catch (error) {

            next(error);

        }

    }

    async findByProject(req, res, next) {

        try {

            const tasks = await taskService.findByProject(
                req.params.projectId
            );

            return res.json({
                success: true,
                data: tasks
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Task Lists
    |--------------------------------------------------------------------------
    */

    async pendingTasks(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await taskService.pendingTasks()
            });

        } catch (error) {

            next(error);

        }

    }

    async inProgressTasks(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await taskService.inProgressTasks()
            });

        } catch (error) {

            next(error);

        }

    }

    async completedTasks(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await taskService.completedTasks()
            });

        } catch (error) {

            next(error);

        }

    }

    async overdueTasks(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await taskService.overdueTasks()
            });

        } catch (error) {

            next(error);

        }

    }

    async todaysTasks(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await taskService.todaysTasks()
            });

        } catch (error) {

            next(error);

        }

    }

    async upcomingTasks(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await taskService.upcomingTasks()
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Workflow
    |--------------------------------------------------------------------------
    */

    async assignTask(req, res, next) {

        try {

            const task = await taskService.assignTask(
                req.params.id,
                req.body.employeeId
            );

            return res.json({
                success: true,
                message: "Task assigned successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async reassignTask(req, res, next) {

        try {

            const task = await taskService.reassignTask(
                req.params.id,
                req.body.employeeId
            );

            return res.json({
                success: true,
                message: "Task reassigned successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async startTask(req, res, next) {

        try {

            const task = await taskService.startTask(req.params.id);

            return res.json({
                success: true,
                message: "Task started successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async updateProgress(req, res, next) {

        try {

            const task = await taskService.updateProgress(
                req.params.id,
                req.body.progress
            );

            return res.json({
                success: true,
                message: "Progress updated successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async completeTask(req, res, next) {

        try {

            const task = await taskService.completeTask(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Task completed successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async cancelTask(req, res, next) {

        try {

            const task = await taskService.cancelTask(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Task cancelled successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async holdTask(req, res, next) {

        try {

            const task = await taskService.holdTask(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Task put on hold.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async resumeTask(req, res, next) {

        try {

            const task = await taskService.resumeTask(req.params.id);

            return res.json({
                success: true,
                message: "Task resumed successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    async updateActualHours(req, res, next) {

        try {

            const task = await taskService.updateActualHours(
                req.params.id,
                req.body.actualHours
            );

            return res.json({
                success: true,
                message: "Actual hours updated successfully.",
                data: task
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async workload(req, res, next) {

        try {

            const result = await taskService.workload(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async statistics(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await taskService.statistics()
            });

        } catch (error) {

            next(error);

        }

    }

    async search(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await taskService.search(
                    req.query.keyword
                )
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new TaskController();