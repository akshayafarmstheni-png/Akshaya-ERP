const BaseRepository = require("../../core/repository/BaseRepository");
const Employee = require("./employee.model");

class EmployeeRepository extends BaseRepository {

    constructor() {
        super(Employee);
    }

    /*
    |--------------------------------------------------------------------------
    | Find Employee By Code
    |--------------------------------------------------------------------------
    */

    async findByCode(employeeCode) {

        return await this.model
            .findOne({
                employeeCode,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("department")
            .populate("designation")
            .populate("role")
            .populate("user")
            .populate("reportingManager")
            .populate("leaveApprover");

    }

    /*
    |--------------------------------------------------------------------------
    | Find Employee By User
    |--------------------------------------------------------------------------
    */

    async findByUser(userId) {

        return await this.model
            .findOne({
                user: userId,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("department")
            .populate("designation")
            .populate("role");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Company
    |--------------------------------------------------------------------------
    */

    async findByCompany(companyId) {

        return await this.model
            .find({
                company: companyId,
                isDeleted: false
            })
            .populate("branch department designation role");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Branch
    |--------------------------------------------------------------------------
    */

    async findByBranch(branchId) {

        return await this.model
            .find({
                branch: branchId,
                isDeleted: false
            })
            .populate("department designation role");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Department
    |--------------------------------------------------------------------------
    */

    async findByDepartment(departmentId) {

        return await this.model
            .find({
                department: departmentId,
                isDeleted: false
            })
            .populate("designation role");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Designation
    |--------------------------------------------------------------------------
    */

    async findByDesignation(designationId) {

        return await this.model
            .find({
                designation: designationId,
                isDeleted: false
            })
            .populate("department role");

    }

    /*
    |--------------------------------------------------------------------------
    | Find Reporting Employees
    |--------------------------------------------------------------------------
    */

    async findReportingEmployees(managerId) {

        return await this.model
            .find({
                reportingManager: managerId,
                isDeleted: false
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Active Employees
    |--------------------------------------------------------------------------
    */

    async getActiveEmployees() {

        return await this.model
            .find({
                employeeStatus: "ACTIVE",
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("department")
            .populate("designation");

    }

    /*
    |--------------------------------------------------------------------------
    | Search Employees
    |--------------------------------------------------------------------------
    */

    async search(keyword) {

        return await this.model.find({

            isDeleted: false,

            $or: [

                {
                    employeeCode: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    firstName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    lastName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    fullName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    email: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    mobile: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Employee Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total =
            await this.model.countDocuments({
                isDeleted: false
            });

        const active =
            await this.model.countDocuments({
                employeeStatus: "ACTIVE",
                isDeleted: false
            });

        const inactive =
            await this.model.countDocuments({
                employeeStatus: "INACTIVE",
                isDeleted: false
            });

        const resigned =
            await this.model.countDocuments({
                employeeStatus: "RESIGNED",
                isDeleted: false
            });

        return {

            total,

            active,

            inactive,

            resigned

        };

    }

}

module.exports = new EmployeeRepository();