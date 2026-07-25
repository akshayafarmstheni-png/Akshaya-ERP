const BaseService = require("../../core/service/BaseService");
const companyRepository = require("./company.repository");

class CompanyService extends BaseService {

    constructor() {
        super(companyRepository);
    }

    async findByCode(companyCode) {

        return await companyRepository.findByCode(companyCode);

    }

    async findByGST(gstNumber) {

        return await companyRepository.findByGST(gstNumber);

    }

    async getActiveCompanies() {

        return await companyRepository.getActiveCompanies();

    }

}

module.exports = new CompanyService();