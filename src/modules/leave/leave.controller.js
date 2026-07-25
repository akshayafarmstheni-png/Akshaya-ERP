const leaveService = require("./leave.service");

class LeaveController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const leave = await leaveService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Leave created successfully.",
                data: leave
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const leaves = await leaveService.findAll(req.query);

            return res.json({
                success: true,
                data: leaves
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const leave = await leaveService.findById(req.params.id);

            return res.json({
                success: true,
                data: leave
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const leave = await leaveService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Leave updated successfully.",
                data: leave
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await leaveService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Leave deleted successfully."
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Leave Application
    |--------------------------------------------------------------------------
    */

    async applyLeave(req, res, next) {

        try {

            const leave = await leaveService.applyLeave(req.body);

            return res.status(201).json({
                success: true,
                message: "Leave applied successfully.",
                data: leave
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

    async findByLeaveNumber(req, res, next) {

        try {

            const leave = await leaveService.findByLeaveNumber(
                req.params.leaveNumber
            );

            return res.json({
                success: true,
                data: leave
            });

        } catch (error) {

            next(error);

        }

    }

    async findByEmployee(req, res, next) {

        try {

            const leave = await leaveService.findByEmployee(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: leave
            });

        } catch (error) {

            next(error);

        }

    }

    async leaveHistory(req, res, next) {

        try {

            const history = await leaveService.leaveHistory(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: history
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

    async pendingLeaves(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await leaveService.pendingLeaves()
            });

        } catch (error) {

            next(error);

        }

    }

    async approvedLeaves(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await leaveService.approvedLeaves()
            });

        } catch (error) {

            next(error);

        }

    }

    async rejectedLeaves(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await leaveService.rejectedLeaves()
            });

        } catch (error) {

            next(error);

        }

    }

    async checkerApprove(req, res, next) {

        try {

            const leave = await leaveService.checkerApprove(
                req.params.id,
                req.body.checkerId
            );

            return res.json({
                success: true,
                message: "Leave checked successfully.",
                data: leave
            });

        } catch (error) {

            next(error);

        }

    }

    async approveLeave(req, res, next) {

        try {

            const leave = await leaveService.approveLeave(
                req.params.id,
                req.body.approverId
            );

            return res.json({
                success: true,
                message: "Leave approved successfully.",
                data: leave
            });

        } catch (error) {

            next(error);

        }

    }

    async rejectLeave(req, res, next) {

        try {

            const leave = await leaveService.rejectLeave(
                req.params.id,
                req.body.approverId,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Leave rejected.",
                data: leave
            });

        } catch (error) {

            next(error);

        }

    }

    async cancelLeave(req, res, next) {

        try {

            const leave = await leaveService.cancelLeave(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Leave cancelled successfully.",
                data: leave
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

    async leaveBalance(req, res, next) {

        try {

            const balance = await leaveService.leaveBalance(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: balance
            });

        } catch (error) {

            next(error);

        }

    }

    async monthlyLeaveReport(req, res, next) {

        try {

            const report = await leaveService.monthlyLeaveReport(
                req.query.month,
                req.query.year
            );

            return res.json({
                success: true,
                data: report
            });

        } catch (error) {

            next(error);

        }

    }

    async leaveRegister(req, res, next) {

        try {

            const report = await leaveService.leaveRegister(
                req.query.month,
                req.query.year
            );

            return res.json({
                success: true,
                data: report
            });

        } catch (error) {

            next(error);

        }

    }

    async lossOfPay(req, res, next) {

        try {

            const data = await leaveService.lossOfPay(
                req.params.employeeId,
                req.query.month,
                req.query.year
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async statistics(req, res, next) {

        try {

            const data = await leaveService.statistics();

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async search(req, res, next) {

        try {

            const data = await leaveService.search(
                req.query.keyword
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new LeaveController();