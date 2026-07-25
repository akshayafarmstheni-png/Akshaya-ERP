const BaseService = require("../../core/service/BaseService");
const paymentRepository = require("./payment.repository");

class PaymentService extends BaseService {

    constructor() {
        super(paymentRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Payment Number
    |--------------------------------------------------------------------------
    */

    async findByPaymentNumber(paymentNumber) {
        return await paymentRepository.findByPaymentNumber(paymentNumber);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Sales Order
    |--------------------------------------------------------------------------
    */

    async findBySalesOrder(salesOrderId) {
        return await paymentRepository.findBySalesOrder(salesOrderId);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Customer
    |--------------------------------------------------------------------------
    */

    async findByCustomer(customerId) {
        return await paymentRepository.findByCustomer(customerId);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Payment Method
    |--------------------------------------------------------------------------
    */

    async findByPaymentMethod(paymentMethod) {
        return await paymentRepository.findByPaymentMethod(paymentMethod);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Payment Status
    |--------------------------------------------------------------------------
    */

    async findByPaymentStatus(paymentStatus) {
        return await paymentRepository.findByPaymentStatus(paymentStatus);
    }

    /*
    |--------------------------------------------------------------------------
    | Date Range
    |--------------------------------------------------------------------------
    */

    async findByDateRange(fromDate, toDate) {
        return await paymentRepository.findByDateRange(fromDate, toDate);
    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {
        return await paymentRepository.statistics();
    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {
        return await paymentRepository.search(keyword);
    }

    /*
    |--------------------------------------------------------------------------
    | Pending Verification
    |--------------------------------------------------------------------------
    */

    async pendingVerification() {
        return await paymentRepository.pendingVerification();
    }

    /*
    |--------------------------------------------------------------------------
    | Pending Approval
    |--------------------------------------------------------------------------
    */

    async pendingApproval() {
        return await paymentRepository.pendingApproval();
    }

    /*
    |--------------------------------------------------------------------------
    | Approved Payments
    |--------------------------------------------------------------------------
    */

    async approvedPayments() {
        return await paymentRepository.approvedPayments();
    }

    /*
    |--------------------------------------------------------------------------
    | Rejected Payments
    |--------------------------------------------------------------------------
    */

    async rejectedPayments() {
        return await paymentRepository.rejectedPayments();
    }

    /*
    |--------------------------------------------------------------------------
    | Verify Payment (Checker)
    |--------------------------------------------------------------------------
    */

    async verifyPayment(id, checkerId) {

        return await this.update(id, {
            paymentStatus: "VERIFIED",
            checker: checkerId
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Approve Payment (Approver)
    |--------------------------------------------------------------------------
    */

    async approvePayment(id, approverId) {

        return await this.update(id, {
            paymentStatus: "APPROVED",
            approver: approverId
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reject Payment
    |--------------------------------------------------------------------------
    */

    async rejectPayment(id, remarks) {

        return await this.update(id, {
            paymentStatus: "REJECTED",
            remarks
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Generate Receipt
    |--------------------------------------------------------------------------
    */

    async generateReceipt(id) {

        return await this.update(id, {
            receiptGenerated: true
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Update Zoho Payment
    |--------------------------------------------------------------------------
    */

    async updateZohoPaymentId(id, zohoPaymentId) {

        return await this.update(id, {
            zohoPaymentId
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Update Tally Voucher
    |--------------------------------------------------------------------------
    */

    async updateTallyVoucherId(id, tallyVoucherId) {

        return await this.update(id, {
            tallyVoucherId
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Integration Lookups
    |--------------------------------------------------------------------------
    */

    async findByZohoPaymentId(zohoPaymentId) {
        return await paymentRepository.findByZohoPaymentId(zohoPaymentId);
    }

    async findByTallyVoucherId(tallyVoucherId) {
        return await paymentRepository.findByTallyVoucherId(tallyVoucherId);
    }

}

module.exports = new PaymentService();