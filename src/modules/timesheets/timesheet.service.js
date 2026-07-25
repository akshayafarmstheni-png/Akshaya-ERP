const BaseService = require("../../core/service/BaseService");
const timesheetRepository = require("./timesheet.repository");

class TimesheetService extends BaseService {

    constructor() {
        super(timesheetRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByTimesheetNumber(timesheetNumber) {

        return await timesheetRepository.findByTimesheetNumber(
            timesheetNumber
        );

    }

    async findByEmployee(employeeId) {

        return await timesheetRepository.findByEmployee(employeeId);

    }

    async findByProject(projectId) {

        return await timesheetRepository.findByProject(projectId);

    }

    async findByTask(taskId) {

        return await timesheetRepository.findByTask(taskId);

    }

    async findByDate(workDate) {

        return await timesheetRepository.findByDate(workDate);

    }

    async weekly(employeeId) {

        return await timesheetRepository.weekly(employeeId);

    }

    async monthly(employeeId) {

        return await timesheetRepository.monthly(employeeId);

    }

    async pendingApproval() {

        return await timesheetRepository.pendingApproval();

    }

    async approvedTimesheets() {

        return await timesheetRepository.approvedTimesheets();

    }

    /*
    |--------------------------------------------------------------------------
    | Workflow
    |--------------------------------------------------------------------------
    */

    async submit(id) {

        return await this.update(id, {

            status: "SUBMITTED",

            submittedAt: new Date()

        });

    }

    async check(id, checkerId) {

        return await this.update(id, {

            status: "CHECKED",

            checker: checkerId

        });

    }

    async approve(id, approverId) {

        return await this.update(id, {

            status: "APPROVED",

            approver: approverId,

            approvedAt: new Date()

        });

    }

    async reject(id, remarks = "") {

        return await this.update(id, {

            status: "REJECTED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Time Calculation
    |--------------------------------------------------------------------------
    */

    async updateHours(
        id,
        totalHours,
        overtimeHours,
        billableHours
    ) {

        return await this.update(id, {

            totalHours,

            overtimeHours,

            billableHours

        });

    }

    async updateProductivity(id, productivity) {

        return await this.update(id, {

            productivity

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async overtimeReport() {

        return await timesheetRepository.overtimeReport();

    }

    async productivityReport() {

        return await timesheetRepository.productivityReport();

    }

    async payrollSummary() {

        return await timesheetRepository.payrollSummary();

    }

    async statistics() {

        return await timesheetRepository.statistics();

    }

    async search(keyword) {

        return await timesheetRepository.search(keyword);

    }

}

module.exports = new TimesheetService();