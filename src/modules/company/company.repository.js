const BaseRepository = require("../../core/repository/BaseRepository");
const Company = require("./company.model");

class CompanyRepository extends BaseRepository {

    constructor() {
        super(Company);
    }

    async findByCode(companyCode) {

        return await this.model.findOne({
            companyCode,
            isDeleted: false
        });

    }

    async findByGST(gstNumber) {

        return await this.model.findOne({
            gstNumber,
            isDeleted: false
        });

    }

    async getActiveCompanies() {

        return await this.model.find({
            status: "ACTIVE",
            isDeleted: false
        });

    }

}

module.exports = new CompanyRepository();