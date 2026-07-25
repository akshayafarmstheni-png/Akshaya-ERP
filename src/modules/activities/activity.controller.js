const activityService = require("./activity.service");

class ActivityController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const activity = await activityService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Activity created successfully.",
                data: activity
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const activities = await activityService.findAll(req.query);

            return res.json({
                success: true,
                data: activities
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const activity = await activityService.findById(req.params.id);

            return res.json({
                success: true,
                data: activity
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const activity = await activityService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Activity updated successfully.",
                data: activity
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await activityService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Activity deleted successfully."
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

    async findByActivityNumber(req, res, next) {

        try {

            const result =
                await activityService.findByActivityNumber(
                    req.params.activityNumber
                );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async findByLead(req, res, next) {

        try {

            const result =
                await activityService.findByLead(
                    req.params.leadId
                );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async findByContact(req, res, next) {

        try {

            const result =
                await activityService.findByContact(
                    req.params.contactId
                );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async findByAccount(req, res, next) {

        try {

            const result =
                await activityService.findByAccount(
                    req.params.accountId
                );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async findByAssignedEmployee(req, res, next) {

        try {

            const result =
                await activityService.findByAssignedEmployee(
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

    /*
    |--------------------------------------------------------------------------
    | Activity Lists
    |--------------------------------------------------------------------------
    */

    async openActivities(req, res, next) {

        try {

            const result =
                await activityService.openActivities();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async inProgressActivities(req, res, next) {

        try {

            const result =
                await activityService.inProgressActivities();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async completedActivities(req, res, next) {

        try {

            const result =
                await activityService.completedActivities();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async overdueActivities(req, res, next) {

        try {

            const result =
                await activityService.overdueActivities();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async todaysActivities(req, res, next) {

        try {

            const result =
                await activityService.todaysActivities();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async upcomingActivities(req, res, next) {

        try {

            const result =
                await activityService.upcomingActivities();

            return res.json({
                success: true,
                data: result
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

    async assignEmployee(req, res, next) {

        try {

            const result =
                await activityService.assignEmployee(
                    req.params.id,
                    req.body.employeeId
                );

            return res.json({
                success: true,
                message: "Employee assigned successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async startActivity(req, res, next) {

        try {

            const result =
                await activityService.startActivity(
                    req.params.id
                );

            return res.json({
                success: true,
                message: "Activity started successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async completeActivity(req, res, next) {

        try {

            const result =
                await activityService.completeActivity(
                    req.params.id,
                    req.body.outcome
                );

            return res.json({
                success: true,
                message: "Activity completed successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async cancelActivity(req, res, next) {

        try {

            const result =
                await activityService.cancelActivity(
                    req.params.id,
                    req.body.reason
                );

            return res.json({
                success: true,
                message: "Activity cancelled successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async markOverdue(req, res, next) {

        try {

            const result =
                await activityService.markOverdue(
                    req.params.id
                );

            return res.json({
                success: true,
                message: "Activity marked as overdue.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async scheduleFollowUp(req, res, next) {

        try {

            const result =
                await activityService.scheduleFollowUp(
                    req.params.id,
                    req.body.nextFollowUpDate
                );

            return res.json({
                success: true,
                message: "Follow-up scheduled successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async markReminderSent(req, res, next) {

        try {

            const result =
                await activityService.markReminderSent(
                    req.params.id
                );

            return res.json({
                success: true,
                message: "Reminder marked as sent.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics(req, res, next) {

        try {

            const result =
                await activityService.statistics();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async search(req, res, next) {

        try {

            const result =
                await activityService.search(
                    req.query.keyword
                );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new ActivityController();