const BaseController = require("../../core/controller/BaseController");
const companyService = require("./company.service");

class CompanyController extends BaseController {

    constructor() {

        super(companyService);

        this.findByCode = this.findByCode.bind(this);
        this.getActiveCompanies =
            this.getActiveCompanies.bind(this);

    }

    async findByCode(req, res, next) {

        try {

            const company =
                await companyService.findByCode(
                    req.params.companyCode
                );

            return res.json({
                success: true,
                data: company
            });

        } catch (error) {

            next(error);

        }

    }

    async getActiveCompanies(req, res, next) {

        try {

            const companies =
                await companyService.getActiveCompanies();

            return res.json({
                success: true,
                data: companies
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new CompanyController();