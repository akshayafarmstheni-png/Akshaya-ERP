const BaseController = require("../../core/controller/BaseController");
const departmentService = require("./department.service");

class DepartmentController extends BaseController {

    constructor() {

        super(departmentService);

        this.findByCode = this.findByCode.bind(this);
        this.findByCompany = this.findByCompany.bind(this);
        this.findByBranch = this.findByBranch.bind(this);
        this.getActiveDepartments = this.getActiveDepartments.bind(this);

    }

    async findByCode(req, res, next) {

        try {

            const data = await departmentService.findByCode(
                req.params.departmentCode
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByCompany(req, res, next) {

        try {

            const data = await departmentService.findByCompany(
                req.params.companyId
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByBranch(req, res, next) {

        try {

            const data = await departmentService.findByBranch(
                req.params.branchId
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async getActiveDepartments(req, res, next) {

        try {

            const data =
                await departmentService.getActiveDepartments();

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

}

module.exports = new DepartmentController();