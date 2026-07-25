const BaseService = require("../../core/service/BaseService");
const leaveRepository = require("./leave.repository");

class LeaveService extends BaseService {

    constructor() {
        super(leaveRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByLeaveNumber(leaveNumber) {

        return await leaveRepository.findByLeaveNumber(
            leaveNumber
        );

    }

    async findByEmployee(employeeId) {

        return await leaveRepository.findByEmployee(
            employeeId
        );

    }

    async leaveHistory(employeeId) {

        return await leaveRepository.leaveHistory(
            employeeId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Leave Validation
    |--------------------------------------------------------------------------
    */

    calculateDays(fromDate, toDate, isHalfDay = false) {

        const from = new Date(fromDate);

        const to = new Date(toDate);

        const diff =
            Math.ceil(
                (to - from) /
                (1000 * 60 * 60 * 24)
            ) + 1;

        return isHalfDay ? 0.5 : diff;

    }

    validateDateRange(fromDate, toDate) {

        if (new Date(fromDate) > new Date(toDate)) {

            throw new Error(
                "From Date cannot be greater than To Date."
            );

        }

        return true;

    }

    /*
    |--------------------------------------------------------------------------
    | Leave Workflow
    |--------------------------------------------------------------------------
    */

    async applyLeave(data) {

        this.validateDateRange(
            data.fromDate,
            data.toDate
        );

        data.totalDays = this.calculateDays(
            data.fromDate,
            data.toDate,
            data.isHalfDay
        );

        data.leaveStatus = "SUBMITTED";

        return await this.create(data);

    }

    async checkerApprove(id, checkerId) {

        return await this.update(id, {

            leaveStatus: "CHECKED",

            checker: checkerId

        });

    }

    async approveLeave(id, approverId) {

        return await this.update(id, {

            leaveStatus: "APPROVED",

            approver: approverId

        });

    }

    async rejectLeave(id, approverId, remarks = "") {

        return await this.update(id, {

            leaveStatus: "REJECTED",

            approver: approverId,

            remarks

        });

    }

    async cancelLeave(id, remarks = "") {

        return await this.update(id, {

            leaveStatus: "CANCELLED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async pendingLeaves() {

        return await leaveRepository.pendingLeaves();

    }

    async approvedLeaves() {

        return await leaveRepository.approvedLeaves();

    }

    async rejectedLeaves() {

        return await leaveRepository.rejectedLeaves();

    }

    async monthlyLeaveReport(month, year) {

        return await leaveRepository.monthlyLeaveReport(
            month,
            year
        );

    }

    async leaveRegister(month, year) {

        return await leaveRepository.leaveRegister(
            month,
            year
        );

    }

    async leaveBalance(employeeId) {

        return await leaveRepository.leaveBalance(
            employeeId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Attendance Integration
    |--------------------------------------------------------------------------
    */

    async approvedLeavesBetween(startDate, endDate) {

        return await leaveRepository.approvedLeavesBetween(
            startDate,
            endDate
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Payroll Integration
    |--------------------------------------------------------------------------
    */

    async lossOfPay(employeeId, month, year) {

        return await leaveRepository.lossOfPay(
            employeeId,
            month,
            year
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await leaveRepository.statistics();

    }

    async search(keyword) {

        return await leaveRepository.search(keyword);

    }

}
module.exports = new LeaveService();