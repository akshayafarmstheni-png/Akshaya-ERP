const BaseService = require("../../core/service/BaseService");
const departmentRepository = require("./department.repository");

class DepartmentService extends BaseService {

    constructor() {
        super(departmentRepository);
    }

    async findByCode(departmentCode) {

        return await departmentRepository.findByCode(
            departmentCode
        );

    }

    async findByCompany(companyId) {

        return await departmentRepository.findByCompany(
            companyId
        );

    }

    async findByBranch(branchId) {

        return await departmentRepository.findByBranch(
            branchId
        );

    }

    async getActiveDepartments() {

        return await departmentRepository.getActiveDepartments();

    }

}

module.exports = new DepartmentService();