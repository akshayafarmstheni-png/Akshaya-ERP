const BaseRepository = require("../../core/repository/BaseRepository");
const Payment = require("./payment.model");

class PaymentRepository extends BaseRepository {

    constructor() {
        super(Payment);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Payment Number
    |--------------------------------------------------------------------------
    */

    async findByPaymentNumber(paymentNumber) {

        return await this.model
            .findOne({
                paymentNumber,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("customer")
            .populate("salesOrder");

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
            .sort({ paymentDate: -1 });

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
            .sort({ paymentDate: -1 });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Payment Method
    |--------------------------------------------------------------------------
    */

    async findByPaymentMethod(paymentMethod) {

        return await this.model.find({

            paymentMethod,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Payment Status
    |--------------------------------------------------------------------------
    */

    async findByPaymentStatus(paymentStatus) {

        return await this.model.find({

            paymentStatus,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Date Range
    |--------------------------------------------------------------------------
    */

    async findByDateRange(fromDate, toDate) {

        return await this.model.find({

            paymentDate: {

                $gte: new Date(fromDate),

                $lte: new Date(toDate)

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Pending Verification
    |--------------------------------------------------------------------------
    */

    async pendingVerification() {

        return await this.model.find({

            paymentStatus: "PENDING",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Pending Approval
    |--------------------------------------------------------------------------
    */

    async pendingApproval() {

        return await this.model.find({

            paymentStatus: "VERIFIED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Approved Payments
    |--------------------------------------------------------------------------
    */

    async approvedPayments() {

        return await this.model.find({

            paymentStatus: "APPROVED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Rejected Payments
    |--------------------------------------------------------------------------
    */

    async rejectedPayments() {

        return await this.model.find({

            paymentStatus: "REJECTED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const totalPayments = await this.model.countDocuments({
            isDeleted: false
        });

        const pendingPayments = await this.model.countDocuments({
            paymentStatus: "PENDING",
            isDeleted: false
        });

        const approvedPayments = await this.model.countDocuments({
            paymentStatus: "APPROVED",
            isDeleted: false
        });

        const rejectedPayments = await this.model.countDocuments({
            paymentStatus: "REJECTED",
            isDeleted: false
        });

        const totalAmount = await this.model.aggregate([
            {
                $match: {
                    isDeleted: false,
                    paymentStatus: "APPROVED"
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]);

        return {

            totalPayments,

            pendingPayments,

            approvedPayments,

            rejectedPayments,

            totalAmount:
                totalAmount.length > 0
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
                    paymentNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    referenceNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    transactionId: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho Lookup
    |--------------------------------------------------------------------------
    */

    async findByZohoPaymentId(zohoPaymentId) {

        return await this.model.findOne({

            zohoPaymentId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Tally Lookup
    |--------------------------------------------------------------------------
    */

    async findByTallyVoucherId(tallyVoucherId) {

        return await this.model.findOne({

            tallyVoucherId,

            isDeleted: false

        });

    }

}

module.exports = new PaymentRepository();