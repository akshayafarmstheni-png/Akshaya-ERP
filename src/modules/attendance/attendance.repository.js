const BaseRepository = require("../../core/repository/BaseRepository");
const Attendance = require("./attendance.model");

class AttendanceRepository extends BaseRepository {

    constructor() {
        super(Attendance);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByAttendanceNumber(attendanceNumber) {

        return await this.model
            .findOne({
                attendanceNumber,
                isDeleted: false
            })
            .populate("employee company branch shift");

    }

    async findByEmployee(employeeId) {

        return await this.model
            .find({
                employee: employeeId,
                isDeleted: false
            })
            .sort({
                attendanceDate: -1
            });

    }

    async findByDate(attendanceDate) {

        return await this.model
            .find({
                attendanceDate,
                isDeleted: false
            })
            .populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Daily Attendance
    |--------------------------------------------------------------------------
    */

    async dailyAttendance(date) {

        return await this.model
            .find({
                attendanceDate: date,
                isDeleted: false
            })
            .populate("employee shift")
            .sort({
                checkIn: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Monthly Attendance
    |--------------------------------------------------------------------------
    */

    async monthlyAttendance(employeeId, year, month) {

        const startDate = new Date(year, month - 1, 1);

        const endDate = new Date(year, month, 0, 23, 59, 59);

        return await this.model.find({

            employee: employeeId,

            attendanceDate: {

                $gte: startDate,

                $lte: endDate

            },

            isDeleted: false

        }).sort({

            attendanceDate: 1

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Late Arrivals
    |--------------------------------------------------------------------------
    */

    async lateArrivals() {

        return await this.model.find({

            lateMinutes: {

                $gt: 0

            },

            isDeleted: false

        }).populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Early Leaving
    |--------------------------------------------------------------------------
    */

    async earlyLeaving() {

        return await this.model.find({

            earlyLeavingMinutes: {

                $gt: 0

            },

            isDeleted: false

        }).populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Overtime
    |--------------------------------------------------------------------------
    */

    async overtimeEmployees() {

        return await this.model.find({

            overtimeMinutes: {

                $gt: 0

            },

            isDeleted: false

        }).populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Absent
    |--------------------------------------------------------------------------
    */

    async absentEmployees(date) {

        return await this.model.find({

            attendanceDate: date,

            attendanceStatus: "ABSENT",

            isDeleted: false

        }).populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Regularization
    |--------------------------------------------------------------------------
    */

    async pendingRegularization() {

        return await this.model.find({

            regularizationStatus: "PENDING",

            isDeleted: false

        }).populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Payroll Summary
    |--------------------------------------------------------------------------
    */

    async payrollSummary(employeeId, year, month) {

        const startDate = new Date(year, month - 1, 1);

        const endDate = new Date(year, month, 0, 23, 59, 59);

        const records = await this.model.find({

            employee: employeeId,

            attendanceDate: {

                $gte: startDate,

                $lte: endDate

            },

            isDeleted: false

        });

        const summary = {

            present: 0,

            absent: 0,

            leave: 0,

            halfDay: 0,

            overtimeMinutes: 0,

            workingMinutes: 0

        };

        records.forEach(record => {

            if (record.attendanceStatus === "PRESENT")
                summary.present++;

            if (record.attendanceStatus === "ABSENT")
                summary.absent++;

            if (record.attendanceStatus === "LEAVE")
                summary.leave++;

            if (record.attendanceStatus === "HALF_DAY")
                summary.halfDay++;

            summary.overtimeMinutes += record.overtimeMinutes;

            summary.workingMinutes += record.workingMinutes;

        });

        return summary;

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total = await this.model.countDocuments({
            isDeleted: false
        });

        const present = await this.model.countDocuments({
            attendanceStatus: "PRESENT",
            isDeleted: false
        });

        const absent = await this.model.countDocuments({
            attendanceStatus: "ABSENT",
            isDeleted: false
        });

        const leave = await this.model.countDocuments({
            attendanceStatus: "LEAVE",
            isDeleted: false
        });

        const pendingRegularization = await this.model.countDocuments({
            regularizationStatus: "PENDING",
            isDeleted: false
        });

        return {

            total,

            present,

            absent,

            leave,

            pendingRegularization

        };

    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {

        return await this.model.find({

            isDeleted: false,

            $or: [

                {

                    attendanceNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    remarks: {

                        $regex: keyword,

                        $options: "i"

                    }

                }

            ]

        });

    }

}

module.exports = new AttendanceRepository();