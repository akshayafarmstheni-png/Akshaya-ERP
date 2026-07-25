const BaseRepository = require("../../core/repository/BaseRepository");
const Department = require("./department.model");

class DepartmentRepository extends BaseRepository {

    constructor() {
        super(Department);
    }

    async findByCode(departmentCode) {

        return await this.model.findOne({

            departmentCode,

            isDeleted: false

        })
        .populate("company")
        .populate("branch")
        .populate("hod");

    }

    async findByCompany(companyId) {

        return await this.model.find({

            company: companyId,

            isDeleted: false

        })
        .populate("company")
        .populate("branch")
        .populate("hod");

    }

    async findByBranch(branchId) {

        return await this.model.find({

            branch: branchId,

            isDeleted: false

        })
        .populate("company")
        .populate("branch")
        .populate("hod");

    }

    async getActiveDepartments() {

        return await this.model.find({

            status: "ACTIVE",

            isDeleted: false

        })
        .populate("company")
        .populate("branch")
        .populate("hod");

    }

}

module.exports = new DepartmentRepository();