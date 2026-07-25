const BaseService = require("../../core/service/BaseService");
const payrollRepository = require("./payroll.repository");

class PayrollService extends BaseService {

    constructor() {
        super(payrollRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByPayrollNumber(payrollNumber) {

        return await payrollRepository.findByPayrollNumber(
            payrollNumber
        );

    }

    async findByEmployee(employeeId) {

        return await payrollRepository.findByEmployee(employeeId);

    }

    async monthlyPayroll(month, year) {

        return await payrollRepository.monthlyPayroll(
            month,
            year
        );

    }

    async payrollHistory(employeeId) {

        return await payrollRepository.payrollHistory(
            employeeId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Payroll Calculation
    |--------------------------------------------------------------------------
    */

    calculateGrossSalary(payroll) {

        return (

            payroll.basicSalary +

            payroll.hra +

            payroll.da +

            payroll.conveyance +

            payroll.medicalAllowance +

            payroll.specialAllowance +

            payroll.incentive +

            payroll.bonus +

            payroll.overtimeAmount

        );

    }

    calculateTotalDeduction(payroll) {

        return (

            payroll.pf +

            payroll.esi +

            payroll.professionalTax +

            payroll.tds +

            payroll.loanDeduction +

            payroll.advanceDeduction +

            payroll.otherDeduction

        );

    }

    calculateNetSalary(payroll) {

        const gross = this.calculateGrossSalary(payroll);

        const deduction = this.calculateTotalDeduction(payroll);

        return gross - deduction;

    }

    async generatePayroll(id) {

        const payroll = await this.findById(id);

        if (!payroll) {

            throw new Error("Payroll not found.");

        }

        const grossSalary = this.calculateGrossSalary(payroll);

        const totalDeduction = this.calculateTotalDeduction(payroll);

        const netSalary = grossSalary - totalDeduction;

        return await this.update(id, {

            grossSalary,

            totalDeduction,

            netSalary,

            paymentStatus: "GENERATED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Workflow
    |--------------------------------------------------------------------------
    */

    async approve(id, approverId) {

        return await this.update(id, {

            paymentStatus: "APPROVED",

            approver: approverId

        });

    }

    async markAsPaid(id, paymentMode, paymentDate = new Date()) {

        return await this.update(id, {

            paymentStatus: "PAID",

            paymentMode,

            paymentDate

        });

    }

    async cancel(id, remarks = "") {

        return await this.update(id, {

            paymentStatus: "CANCELLED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async pendingPayroll() {

        return await payrollRepository.pendingPayroll();

    }

    async paidPayroll() {

        return await payrollRepository.paidPayroll();

    }

    async payrollRegister(month, year) {

        return await payrollRepository.payrollRegister(
            month,
            year
        );

    }

    async bankTransferReport(month, year) {

        return await payrollRepository.bankTransferReport(
            month,
            year
        );

    }

    async statutoryReport(month, year) {

        return await payrollRepository.statutoryReport(
            month,
            year
        );

    }

    async payslip(id) {

        return await payrollRepository.payslip(id);

    }

    async statistics() {

        return await payrollRepository.statistics();

    }

    async search(keyword) {

        return await payrollRepository.search(keyword);

    }

}

module.exports = new PayrollService();