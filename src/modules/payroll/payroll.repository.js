const BaseRepository = require("../../core/repository/BaseRepository");
const Payroll = require("./payroll.model");

class PayrollRepository extends BaseRepository {

    constructor() {
        super(Payroll);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByPayrollNumber(payrollNumber) {

        return await this.model
            .findOne({
                payrollNumber,
                isDeleted: false
            })
            .populate("employee company branch salaryStructure");

    }

    async findByEmployee(employeeId) {

        return await this.model
            .find({
                employee: employeeId,
                isDeleted: false
            })
            .sort({
                payrollYear: -1,
                payrollMonth: -1
            });

    }

    async monthlyPayroll(month, year) {

        return await this.model
            .find({
                payrollMonth: month,
                payrollYear: year,
                isDeleted: false
            })
            .populate("employee")
            .sort({
                payrollNumber: 1
            });

    }

    async payrollHistory(employeeId) {

        return await this.model
            .find({
                employee: employeeId,
                isDeleted: false
            })
            .sort({
                payrollYear: -1,
                payrollMonth: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Status
    |--------------------------------------------------------------------------
    */

    async pendingPayroll() {

        return await this.model
            .find({
                paymentStatus: {
                    $in: [
                        "DRAFT",
                        "GENERATED",
                        "APPROVED"
                    ]
                },
                isDeleted: false
            })
            .populate("employee");

    }

    async paidPayroll() {

        return await this.model
            .find({
                paymentStatus: "PAID",
                isDeleted: false
            })
            .populate("employee");

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async payrollRegister(month, year) {

        return await this.model
            .find({
                payrollMonth: month,
                payrollYear: year,
                isDeleted: false
            })
            .populate("employee");

    }

    async bankTransferReport(month, year) {

        return await this.model
            .find({
                payrollMonth: month,
                payrollYear: year,
                paymentStatus: "APPROVED",
                paymentMode: "BANK_TRANSFER",
                isDeleted: false
            })
            .populate("employee");

    }

    async statutoryReport(month, year) {

        return await this.model
            .find({
                payrollMonth: month,
                payrollYear: year,
                isDeleted: false
            })
            .select(
                "employee pf esi professionalTax tds grossSalary netSalary"
            )
            .populate("employee");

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

        const draft = await this.model.countDocuments({
            paymentStatus: "DRAFT",
            isDeleted: false
        });

        const generated = await this.model.countDocuments({
            paymentStatus: "GENERATED",
            isDeleted: false
        });

        const approved = await this.model.countDocuments({
            paymentStatus: "APPROVED",
            isDeleted: false
        });

        const paid = await this.model.countDocuments({
            paymentStatus: "PAID",
            isDeleted: false
        });

        const totalNetSalary = await this.model.aggregate([
            {
                $match: {
                    isDeleted: false
                }
            },
            {
                $group: {
                    _id: null,
                    amount: {
                        $sum: "$netSalary"
                    }
                }
            }
        ]);

        return {

            total,

            draft,

            generated,

            approved,

            paid,

            totalNetSalary:
                totalNetSalary.length > 0
                    ? totalNetSalary[0].amount
                    : 0

        };

    }

    /*
    |--------------------------------------------------------------------------
    | Payslip
    |--------------------------------------------------------------------------
    */

    async payslip(id) {

        return await this.model
            .findById(id)
            .populate(
                "employee company branch salaryStructure"
            );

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

                    payrollNumber: {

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

module.exports = new PayrollRepository();