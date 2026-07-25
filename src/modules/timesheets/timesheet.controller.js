const timesheetService = require("./timesheet.service");

class TimesheetController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const timesheet = await timesheetService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Timesheet created successfully.",
                data: timesheet
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const timesheets = await timesheetService.findAll(req.query);

            return res.json({
                success: true,
                data: timesheets
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const timesheet = await timesheetService.findById(req.params.id);

            return res.json({
                success: true,
                data: timesheet
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const timesheet = await timesheetService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Timesheet updated successfully.",
                data: timesheet
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await timesheetService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Timesheet deleted successfully."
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

    async findByTimesheetNumber(req, res, next) {

        try {

            const result = await timesheetService.findByTimesheetNumber(
                req.params.timesheetNumber
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async findByEmployee(req, res, next) {

        try {

            const result = await timesheetService.findByEmployee(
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

    async findByProject(req, res, next) {

        try {

            const result = await timesheetService.findByProject(
                req.params.projectId
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async findByTask(req, res, next) {

        try {

            const result = await timesheetService.findByTask(
                req.params.taskId
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async findByDate(req, res, next) {

        try {

            const result = await timesheetService.findByDate(
                req.query.workDate
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async weekly(req, res, next) {

        try {

            const result = await timesheetService.weekly(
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

    async monthly(req, res, next) {

        try {

            const result = await timesheetService.monthly(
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
    | Approval Workflow
    |--------------------------------------------------------------------------
    */

    async submit(req, res, next) {

        try {

            const result = await timesheetService.submit(req.params.id);

            return res.json({
                success: true,
                message: "Timesheet submitted successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async check(req, res, next) {

        try {

            const result = await timesheetService.check(
                req.params.id,
                req.body.checkerId
            );

            return res.json({
                success: true,
                message: "Timesheet checked successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async approve(req, res, next) {

        try {

            const result = await timesheetService.approve(
                req.params.id,
                req.body.approverId
            );

            return res.json({
                success: true,
                message: "Timesheet approved successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async reject(req, res, next) {

        try {

            const result = await timesheetService.reject(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Timesheet rejected successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Hours & Productivity
    |--------------------------------------------------------------------------
    */

    async updateHours(req, res, next) {

        try {

            const result = await timesheetService.updateHours(
                req.params.id,
                req.body.totalHours,
                req.body.overtimeHours,
                req.body.billableHours
            );

            return res.json({
                success: true,
                message: "Hours updated successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async updateProductivity(req, res, next) {

        try {

            const result = await timesheetService.updateProductivity(
                req.params.id,
                req.body.productivity
            );

            return res.json({
                success: true,
                message: "Productivity updated successfully.",
                data: result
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

    async overtimeReport(req, res, next) {

        try {

            const result = await timesheetService.overtimeReport();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async productivityReport(req, res, next) {

        try {

            const result = await timesheetService.productivityReport();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    async payrollSummary(req, res, next) {

        try {

            const result = await timesheetService.payrollSummary();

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

            const result = await timesheetService.statistics();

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

            const result = await timesheetService.search(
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

module.exports = new TimesheetController();