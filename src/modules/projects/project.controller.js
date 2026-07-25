const projectService = require("./project.service");

class ProjectController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const project = await projectService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Project created successfully.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const projects = await projectService.findAll(req.query);

            return res.json({
                success: true,
                data: projects
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const project = await projectService.findById(req.params.id);

            return res.json({
                success: true,
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const project = await projectService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Project updated successfully.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await projectService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Project deleted successfully."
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

    async findByProjectNumber(req, res, next) {

        try {

            const project = await projectService.findByProjectNumber(
                req.params.projectNumber
            );

            return res.json({
                success: true,
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async findByProjectName(req, res, next) {

        try {

            const projects = await projectService.findByProjectName(
                req.query.name
            );

            return res.json({
                success: true,
                data: projects
            });

        } catch (error) {

            next(error);

        }

    }

    async findByManager(req, res, next) {

        try {

            const projects = await projectService.findByManager(
                req.params.managerId
            );

            return res.json({
                success: true,
                data: projects
            });

        } catch (error) {

            next(error);

        }

    }

    async findByCustomer(req, res, next) {

        try {

            const projects = await projectService.findByCustomer(
                req.params.customerId
            );

            return res.json({
                success: true,
                data: projects
            });

        } catch (error) {

            next(error);

        }

    }

    async findByEmployee(req, res, next) {

        try {

            const projects = await projectService.findByEmployee(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: projects
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Status Lists
    |--------------------------------------------------------------------------
    */

    async plannedProjects(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await projectService.plannedProjects()
            });

        } catch (error) {

            next(error);

        }

    }

    async activeProjects(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await projectService.activeProjects()
            });

        } catch (error) {

            next(error);

        }

    }

    async onHoldProjects(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await projectService.onHoldProjects()
            });

        } catch (error) {

            next(error);

        }

    }

    async completedProjects(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await projectService.completedProjects()
            });

        } catch (error) {

            next(error);

        }

    }

    async cancelledProjects(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await projectService.cancelledProjects()
            });

        } catch (error) {

            next(error);

        }

    }

    async overdueProjects(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await projectService.overdueProjects()
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Team Management
    |--------------------------------------------------------------------------
    */

    async addMember(req, res, next) {

        try {

            const project = await projectService.addMember(
                req.params.id,
                req.body.employeeId
            );

            return res.json({
                success: true,
                message: "Member added successfully.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async removeMember(req, res, next) {

        try {

            const project = await projectService.removeMember(
                req.params.id,
                req.body.employeeId
            );

            return res.json({
                success: true,
                message: "Member removed successfully.",
                data: project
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

    async startProject(req, res, next) {

        try {

            const project = await projectService.startProject(req.params.id);

            return res.json({
                success: true,
                message: "Project started successfully.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async holdProject(req, res, next) {

        try {

            const project = await projectService.holdProject(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Project placed on hold.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async resumeProject(req, res, next) {

        try {

            const project = await projectService.resumeProject(req.params.id);

            return res.json({
                success: true,
                message: "Project resumed successfully.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async completeProject(req, res, next) {

        try {

            const project = await projectService.completeProject(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Project completed successfully.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async cancelProject(req, res, next) {

        try {

            const project = await projectService.cancelProject(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Project cancelled successfully.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Progress & Cost
    |--------------------------------------------------------------------------
    */

    async updateProgress(req, res, next) {

        try {

            const project = await projectService.updateProgress(
                req.params.id,
                req.body.progress
            );

            return res.json({
                success: true,
                message: "Project progress updated.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async updateBudget(req, res, next) {

        try {

            const project = await projectService.updateBudget(
                req.params.id,
                req.body.budget
            );

            return res.json({
                success: true,
                message: "Project budget updated.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async updateEstimatedCost(req, res, next) {

        try {

            const project = await projectService.updateEstimatedCost(
                req.params.id,
                req.body.estimatedCost
            );

            return res.json({
                success: true,
                message: "Estimated cost updated.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async updateActualCost(req, res, next) {

        try {

            const project = await projectService.updateActualCost(
                req.params.id,
                req.body.actualCost
            );

            return res.json({
                success: true,
                message: "Actual cost updated.",
                data: project
            });

        } catch (error) {

            next(error);

        }

    }

    async costSummary(req, res, next) {

        try {

            const summary = await projectService.costSummary(req.params.id);

            return res.json({
                success: true,
                data: summary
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

    async statistics(req, res, next) {

        try {

            const statistics = await projectService.statistics();

            return res.json({
                success: true,
                data: statistics
            });

        } catch (error) {

            next(error);

        }

    }

    async search(req, res, next) {

        try {

            const projects = await projectService.search(req.query.keyword);

            return res.json({
                success: true,
                data: projects
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new ProjectController();