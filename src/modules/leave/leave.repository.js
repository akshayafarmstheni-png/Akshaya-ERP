const BaseRepository = require("../../core/repository/BaseRepository");
const Leave = require("./leave.model");

class LeaveRepository extends BaseRepository {

    constructor() {
        super(Leave);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByLeaveNumber(leaveNumber) {

        return await this.model
            .findOne({
                leaveNumber,
                isDeleted: false
            })
            .populate("employee company branch");

    }

    async findByEmployee(employeeId) {

        return await this.model
            .find({
                employee: employeeId,
                isDeleted: false
            })
            .sort({
                fromDate: -1
            });

    }

    async leaveHistory(employeeId) {

        return await this.model
            .find({
                employee: employeeId,
                isDeleted: false
            })
            .sort({
                createdAt: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Workflow
    |--------------------------------------------------------------------------
    */

    async pendingLeaves() {

        return await this.model
            .find({
                leaveStatus: {
                    $in: [
                        "SUBMITTED",
                        "CHECKED"
                    ]
                },
                isDeleted: false
            })
            .populate("employee");

    }

    async approvedLeaves() {

        return await this.model
            .find({
                leaveStatus: "APPROVED",
                isDeleted: false
            })
            .populate("employee");

    }

    async rejectedLeaves() {

        return await this.model
            .find({
                leaveStatus: "REJECTED",
                isDeleted: false
            })
            .populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async monthlyLeaveReport(month, year) {

        const startDate = new Date(year, month - 1, 1);

        const endDate = new Date(year, month, 0, 23, 59, 59);

        return await this.model.find({

            fromDate: {

                $gte: startDate,

                $lte: endDate

            },

            isDeleted: false

        }).populate("employee");

    }

    async leaveRegister(month, year) {

        return await this.monthlyLeaveReport(
            month,
            year
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Leave Balance
    |--------------------------------------------------------------------------
    */

    async leaveBalance(employeeId) {

        const approved = await this.model.find({

            employee: employeeId,

            leaveStatus: "APPROVED",

            isDeleted: false

        });

        const summary = {};

        approved.forEach(item => {

            if (!summary[item.leaveType]) {

                summary[item.leaveType] = 0;

            }

            summary[item.leaveType] += item.totalDays;

        });

        return summary;

    }

    /*
    |--------------------------------------------------------------------------
    | Attendance Integration
    |--------------------------------------------------------------------------
    */

    async approvedLeavesBetween(startDate, endDate) {

        return await this.model.find({

            leaveStatus: "APPROVED",

            fromDate: {

                $lte: endDate

            },

            toDate: {

                $gte: startDate

            },

            isDeleted: false

        }).populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Payroll Integration (LOP)
    |--------------------------------------------------------------------------
    */

    async lossOfPay(employeeId, month, year) {

        const startDate = new Date(year, month - 1, 1);

        const endDate = new Date(year, month, 0, 23, 59, 59);

        return await this.model.find({

            employee: employeeId,

            leaveType: "LOSS_OF_PAY",

            leaveStatus: "APPROVED",

            fromDate: {

                $gte: startDate,

                $lte: endDate

            },

            isDeleted: false

        });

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

        const pending = await this.model.countDocuments({
            leaveStatus: {
                $in: [
                    "SUBMITTED",
                    "CHECKED"
                ]
            },
            isDeleted: false
        });

        const approved = await this.model.countDocuments({
            leaveStatus: "APPROVED",
            isDeleted: false
        });

        const rejected = await this.model.countDocuments({
            leaveStatus: "REJECTED",
            isDeleted: false
        });

        return {

            total,

            pending,

            approved,

            rejected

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

                    leaveNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    reason: {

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

module.exports = new LeaveRepository();