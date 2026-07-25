const BaseRepository = require("../../core/repository/BaseRepository");
const Invoice = require("./invoice.model");

class InvoiceRepository extends BaseRepository {

    constructor() {
        super(Invoice);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Invoice Number
    |--------------------------------------------------------------------------
    */

    async findByInvoiceNumber(invoiceNumber) {

        return await this.model
            .findOne({
                invoiceNumber,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("customer")
            .populate("salesOrder")
            .populate("payment");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Sales Order
    |--------------------------------------------------------------------------
    */

    async findBySalesOrder(salesOrderId) {

        return await this.model
            .find({
                salesOrder: salesOrderId,
                isDeleted: false
            })
            .sort({ invoiceDate: -1 });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Payment
    |--------------------------------------------------------------------------
    */

    async findByPayment(paymentId) {

        return await this.model
            .find({
                payment: paymentId,
                isDeleted: false
            })
            .sort({ invoiceDate: -1 });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Customer
    |--------------------------------------------------------------------------
    */

    async findByCustomer(customerId) {

        return await this.model
            .find({
                customer: customerId,
                isDeleted: false
            })
            .sort({ invoiceDate: -1 });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Status
    |--------------------------------------------------------------------------
    */

    async findByStatus(invoiceStatus) {

        return await this.model.find({

            invoiceStatus,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Date Range
    |--------------------------------------------------------------------------
    */

    async findByDateRange(fromDate, toDate) {

        return await this.model.find({

            invoiceDate: {

                $gte: new Date(fromDate),

                $lte: new Date(toDate)

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const totalInvoices = await this.model.countDocuments({
            isDeleted: false
        });

        const draftInvoices = await this.model.countDocuments({
            invoiceStatus: "DRAFT",
            isDeleted: false
        });

        const approvedInvoices = await this.model.countDocuments({
            invoiceStatus: "APPROVED",
            isDeleted: false
        });

        const paidInvoices = await this.model.countDocuments({
            invoiceStatus: "PAID",
            isDeleted: false
        });

        const totalAmount = await this.model.aggregate([
            {
                $match: {
                    isDeleted: false
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$grandTotal"
                    }
                }
            }
        ]);

        return {

            totalInvoices,

            draftInvoices,

            approvedInvoices,

            paidInvoices,

            totalAmount:
                totalAmount.length
                    ? totalAmount[0].total
                    : 0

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
                    invoiceNumber: {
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

    /*
    |--------------------------------------------------------------------------
    | PDF Generated
    |--------------------------------------------------------------------------
    */

    async pdfGenerated() {

        return await this.model.find({

            pdfGenerated: true,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Pending PDF
    |--------------------------------------------------------------------------
    */

    async pendingPdf() {

        return await this.model.find({

            pdfGenerated: false,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho Invoice Lookup
    |--------------------------------------------------------------------------
    */

    async findByZohoInvoiceId(zohoInvoiceId) {

        return await this.model.findOne({

            zohoInvoiceId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Tally Voucher Lookup
    |--------------------------------------------------------------------------
    */

    async findByTallyVoucherId(tallyVoucherId) {

        return await this.model.findOne({

            tallyVoucherId,

            isDeleted: false

        });

    }

}

module.exports = new InvoiceRepository();