const BaseService = require("../../core/service/BaseService");
const employeeRepository = require("./employee.repository");

class EmployeeService extends BaseService {

    constructor() {
        super(employeeRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Find Employee
    |--------------------------------------------------------------------------
    */

    async findByCode(employeeCode) {

        return await employeeRepository.findByCode(employeeCode);

    }

    async findByUser(userId) {

        return await employeeRepository.findByUser(userId);

    }

    async findByCompany(companyId) {

        return await employeeRepository.findByCompany(companyId);

    }

    async findByBranch(branchId) {

        return await employeeRepository.findByBranch(branchId);

    }

    async findByDepartment(departmentId) {

        return await employeeRepository.findByDepartment(departmentId);

    }

    async findByDesignation(designationId) {

        return await employeeRepository.findByDesignation(designationId);

    }

    async getActiveEmployees() {

        return await employeeRepository.getActiveEmployees();

    }

    async search(keyword) {

        return await employeeRepository.search(keyword);

    }

    async statistics() {

        return await employeeRepository.statistics();

    }

    /*
    |--------------------------------------------------------------------------
    | Transfer Employee
    |--------------------------------------------------------------------------
    */

    async transfer(employeeId, data) {

        return await this.repository.update(employeeId, {

            company: data.company,

            branch: data.branch,

            department: data.department,

            designation: data.designation,

            reportingManager: data.reportingManager,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Promotion
    |--------------------------------------------------------------------------
    */

    async promote(employeeId, designationId) {

        return await this.repository.update(employeeId, {

            designation: designationId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Change Department
    |--------------------------------------------------------------------------
    */

    async changeDepartment(employeeId, departmentId) {

        return await this.repository.update(employeeId, {

            department: departmentId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Change Reporting Manager
    |--------------------------------------------------------------------------
    */

    async changeReportingManager(employeeId, managerId) {

        return await this.repository.update(employeeId, {

            reportingManager: managerId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Activate Employee
    |--------------------------------------------------------------------------
    */

    async activate(employeeId) {

        return await this.repository.update(employeeId, {

            employeeStatus: "ACTIVE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Deactivate Employee
    |--------------------------------------------------------------------------
    */

    async deactivate(employeeId) {

        return await this.repository.update(employeeId, {

            employeeStatus: "INACTIVE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Relieve Employee
    |--------------------------------------------------------------------------
    */

    async relieve(employeeId) {

        return await this.repository.update(employeeId, {

            employeeStatus: "RESIGNED",

            relievingDate: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Terminate Employee
    |--------------------------------------------------------------------------
    */

    async terminate(employeeId) {

        return await this.repository.update(employeeId, {

            employeeStatus: "TERMINATED",

            relievingDate: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Rejoin Employee
    |--------------------------------------------------------------------------
    */

    async rejoin(employeeId) {

        return await this.repository.update(employeeId, {

            employeeStatus: "ACTIVE",

            relievingDate: null

        });

    }

}

module.exports = new EmployeeService();