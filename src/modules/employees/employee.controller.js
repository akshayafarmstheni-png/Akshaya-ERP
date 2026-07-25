const BaseController = require("../../core/controller/BaseController");
const employeeService = require("./employee.service");

class EmployeeController extends BaseController {

    constructor() {

        super(employeeService);

        this.findByCode = this.findByCode.bind(this);
        this.findByUser = this.findByUser.bind(this);
        this.findByCompany = this.findByCompany.bind(this);
        this.findByBranch = this.findByBranch.bind(this);
        this.findByDepartment = this.findByDepartment.bind(this);
        this.findByDesignation = this.findByDesignation.bind(this);

        this.search = this.search.bind(this);
        this.statistics = this.statistics.bind(this);

        this.transfer = this.transfer.bind(this);
        this.promote = this.promote.bind(this);
        this.changeDepartment = this.changeDepartment.bind(this);
        this.changeReportingManager = this.changeReportingManager.bind(this);

        this.activate = this.activate.bind(this);
        this.deactivate = this.deactivate.bind(this);
        this.relieve = this.relieve.bind(this);
        this.terminate = this.terminate.bind(this);
        this.rejoin = this.rejoin.bind(this);

    }

    async findByCode(req, res, next) {

        try {

            const data = await employeeService.findByCode(
                req.params.employeeCode
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findByUser(req, res, next) {

        try {

            const data = await employeeService.findByUser(
                req.params.userId
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findByCompany(req, res, next) {

        try {

            const data = await employeeService.findByCompany(
                req.params.companyId
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findByBranch(req, res, next) {

        try {

            const data = await employeeService.findByBranch(
                req.params.branchId
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findByDepartment(req, res, next) {

        try {

            const data = await employeeService.findByDepartment(
                req.params.departmentId
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findByDesignation(req, res, next) {

        try {

            const data = await employeeService.findByDesignation(
                req.params.designationId
            );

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

            const keyword = req.query.keyword || "";

            const data = await employeeService.search(keyword);

            return res.json({
                success: true,
                count: data.length,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async statistics(req, res, next) {

        try {

            const data = await employeeService.statistics();

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async transfer(req, res, next) {

        try {

            const data = await employeeService.transfer(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Employee transferred successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async promote(req, res, next) {

        try {

            const data = await employeeService.promote(
                req.params.id,
                req.body.designation
            );

            return res.json({
                success: true,
                message: "Employee promoted successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async changeDepartment(req, res, next) {

        try {

            const data = await employeeService.changeDepartment(
                req.params.id,
                req.body.department
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async changeReportingManager(req, res, next) {

        try {

            const data = await employeeService.changeReportingManager(
                req.params.id,
                req.body.reportingManager
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async activate(req, res, next) {

        try {

            const data = await employeeService.activate(req.params.id);

            return res.json({
                success: true,
                message: "Employee activated.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async deactivate(req, res, next) {

        try {

            const data = await employeeService.deactivate(req.params.id);

            return res.json({
                success: true,
                message: "Employee deactivated.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async relieve(req, res, next) {

        try {

            const data = await employeeService.relieve(req.params.id);

            return res.json({
                success: true,
                message: "Employee relieved successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async terminate(req, res, next) {

        try {

            const data = await employeeService.terminate(req.params.id);

            return res.json({
                success: true,
                message: "Employee terminated successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async rejoin(req, res, next) {

        try {

            const data = await employeeService.rejoin(req.params.id);

            return res.json({
                success: true,
                message: "Employee rejoined successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new EmployeeController();