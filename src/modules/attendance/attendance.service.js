const BaseService = require("../../core/service/BaseService");
const attendanceRepository = require("./attendance.repository");

class AttendanceService extends BaseService {

    constructor() {
        super(attendanceRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByAttendanceNumber(attendanceNumber) {

        return await attendanceRepository.findByAttendanceNumber(
            attendanceNumber
        );

    }

    async findByEmployee(employeeId) {

        return await attendanceRepository.findByEmployee(employeeId);

    }

    async findByDate(date) {

        return await attendanceRepository.findByDate(date);

    }

    async dailyAttendance(date) {

        return await attendanceRepository.dailyAttendance(date);

    }

    async monthlyAttendance(employeeId, year, month) {

        return await attendanceRepository.monthlyAttendance(
            employeeId,
            year,
            month
        );

    }

    async lateArrivals() {

        return await attendanceRepository.lateArrivals();

    }

    async earlyLeaving() {

        return await attendanceRepository.earlyLeaving();

    }

    async overtimeEmployees() {

        return await attendanceRepository.overtimeEmployees();

    }

    async absentEmployees(date) {

        return await attendanceRepository.absentEmployees(date);

    }

    async pendingRegularization() {

        return await attendanceRepository.pendingRegularization();

    }

    /*
    |--------------------------------------------------------------------------
    | Attendance Workflow
    |--------------------------------------------------------------------------
    */

    async checkIn(id, checkInTime = new Date()) {

        return await this.update(id, {

            checkIn: checkInTime

        });

    }

    async checkOut(id, checkOutTime = new Date()) {

        const attendance = await this.findById(id);

        if (!attendance) {

            throw new Error("Attendance not found.");

        }

        const workedMinutes = Math.max(
            0,
            Math.floor(
                (checkOutTime - attendance.checkIn) / 60000
            ) - attendance.breakMinutes
        );

        return await this.update(id, {

            checkOut: checkOutTime,

            workingMinutes: workedMinutes

        });

    }

    async updateBreak(id, breakMinutes) {

        return await this.update(id, {

            breakMinutes

        });

    }

    async updateOvertime(id, overtimeMinutes) {

        return await this.update(id, {

            overtimeMinutes

        });

    }

    async updateLateMinutes(id, lateMinutes) {

        return await this.update(id, {

            lateMinutes

        });

    }

    async updateEarlyLeaving(id, earlyLeavingMinutes) {

        return await this.update(id, {

            earlyLeavingMinutes

        });

    }

    async regularizationRequest(id) {

        return await this.update(id, {

            regularizationStatus: "PENDING"

        });

    }

    async approveRegularization(id, approverId) {

        return await this.update(id, {

            regularizationStatus: "APPROVED",

            approver: approverId

        });

    }

    async rejectRegularization(id, approverId, remarks = "") {

        return await this.update(id, {

            regularizationStatus: "REJECTED",

            approver: approverId,

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async payrollSummary(employeeId, year, month) {

        return await attendanceRepository.payrollSummary(
            employeeId,
            year,
            month
        );

    }

    async statistics() {

        return await attendanceRepository.statistics();

    }

    async search(keyword) {

        return await attendanceRepository.search(keyword);

    }

}

module.exports = new AttendanceService();