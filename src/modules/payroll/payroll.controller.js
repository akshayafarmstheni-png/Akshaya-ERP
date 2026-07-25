const payrollService = require("./payroll.service");

class PayrollController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const payroll = await payrollService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Payroll created successfully.",
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const payrolls = await payrollService.findAll(req.query);

            return res.json({
                success: true,
                data: payrolls
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const payroll = await payrollService.findById(req.params.id);

            return res.json({
                success: true,
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const payroll = await payrollService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Payroll updated successfully.",
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await payrollService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Payroll deleted successfully."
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

    async findByPayrollNumber(req, res, next) {

        try {

            const payroll = await payrollService.findByPayrollNumber(
                req.params.payrollNumber
            );

            return res.json({
                success: true,
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async findByEmployee(req, res, next) {

        try {

            const payroll = await payrollService.findByEmployee(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async monthlyPayroll(req, res, next) {

        try {

            const payroll = await payrollService.monthlyPayroll(
                req.query.month,
                req.query.year
            );

            return res.json({
                success: true,
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async payrollHistory(req, res, next) {

        try {

            const payroll = await payrollService.payrollHistory(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Payroll Processing
    |--------------------------------------------------------------------------
    */

    async generatePayroll(req, res, next) {

        try {

            const payroll = await payrollService.generatePayroll(
                req.params.id
            );

            return res.json({
                success: true,
                message: "Payroll generated successfully.",
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async approve(req, res, next) {

        try {

            const payroll = await payrollService.approve(
                req.params.id,
                req.body.approverId
            );

            return res.json({
                success: true,
                message: "Payroll approved successfully.",
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async markAsPaid(req, res, next) {

        try {

            const payroll = await payrollService.markAsPaid(
                req.params.id,
                req.body.paymentMode
            );

            return res.json({
                success: true,
                message: "Payroll marked as paid.",
                data: payroll
            });

        } catch (error) {

            next(error);

        }

    }

    async cancel(req, res, next) {

        try {

            const payroll = await payrollService.cancel(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Payroll cancelled.",
                data: payroll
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

    async pendingPayroll(req, res, next) {

        try {

            const data = await payrollService.pendingPayroll();

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async paidPayroll(req, res, next) {

        try {

            const data = await payrollService.paidPayroll();

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async payrollRegister(req, res, next) {

        try {

            const data = await payrollService.payrollRegister(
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

    async bankTransferReport(req, res, next) {

        try {

            const data = await payrollService.bankTransferReport(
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

    async statutoryReport(req, res, next) {

        try {

            const data = await payrollService.statutoryReport(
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

    async payslip(req, res, next) {

        try {

            const data = await payrollService.payslip(
                req.params.id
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

            const data = await payrollService.statistics();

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

            const data = await payrollService.search(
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

module.exports = new PayrollController();