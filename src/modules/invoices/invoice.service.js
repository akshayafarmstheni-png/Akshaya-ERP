const BaseService = require("../../core/service/BaseService");
const invoiceRepository = require("./invoice.repository");

class InvoiceService extends BaseService {

    constructor() {
        super(invoiceRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Invoice Number
    |--------------------------------------------------------------------------
    */

    async findByInvoiceNumber(invoiceNumber) {

        return await invoiceRepository.findByInvoiceNumber(invoiceNumber);

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Sales Order
    |--------------------------------------------------------------------------
    */

    async findBySalesOrder(salesOrderId) {

        return await invoiceRepository.findBySalesOrder(salesOrderId);

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Payment
    |--------------------------------------------------------------------------
    */

    async findByPayment(paymentId) {

        return await invoiceRepository.findByPayment(paymentId);

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Customer
    |--------------------------------------------------------------------------
    */

    async findByCustomer(customerId) {

        return await invoiceRepository.findByCustomer(customerId);

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Status
    |--------------------------------------------------------------------------
    */

    async findByStatus(invoiceStatus) {

        return await invoiceRepository.findByStatus(invoiceStatus);

    }

    /*
    |--------------------------------------------------------------------------
    | Date Range
    |--------------------------------------------------------------------------
    */

    async findByDateRange(fromDate, toDate) {

        return await invoiceRepository.findByDateRange(fromDate, toDate);

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await invoiceRepository.statistics();

    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {

        return await invoiceRepository.search(keyword);

    }

    /*
    |--------------------------------------------------------------------------
    | Invoice Approval Workflow
    |--------------------------------------------------------------------------
    */

    async approveInvoice(id, approverId) {

        return await this.update(id, {

            invoiceStatus: "APPROVED",

            approver: approverId

        });

    }

    async cancelInvoice(id, remarks) {

        return await this.update(id, {

            invoiceStatus: "CANCELLED",

            remarks

        });

    }

    async markAsSent(id) {

        return await this.update(id, {

            invoiceStatus: "SENT"

        });

    }

    async markAsPaid(id) {

        return await this.update(id, {

            invoiceStatus: "PAID"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | PDF Generation
    |--------------------------------------------------------------------------
    */

    async generatePdf(id, pdfUrl) {

        return await this.update(id, {

            pdfGenerated: true,

            pdfUrl

        });

    }

    async pdfGenerated() {

        return await invoiceRepository.pdfGenerated();

    }

    async pendingPdf() {

        return await invoiceRepository.pendingPdf();

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho Integration
    |--------------------------------------------------------------------------
    */

    async updateZohoInvoiceId(id, zohoInvoiceId) {

        return await this.update(id, {

            zohoInvoiceId

        });

    }

    async findByZohoInvoiceId(zohoInvoiceId) {

        return await invoiceRepository.findByZohoInvoiceId(zohoInvoiceId);

    }

    /*
    |--------------------------------------------------------------------------
    | Tally Integration
    |--------------------------------------------------------------------------
    */

    async updateTallyVoucherId(id, tallyVoucherId) {

        return await this.update(id, {

            tallyVoucherId

        });

    }

    async findByTallyVoucherId(tallyVoucherId) {

        return await invoiceRepository.findByTallyVoucherId(tallyVoucherId);

    }

}

module.exports = new InvoiceService();