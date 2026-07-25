const BaseRepository = require("../../core/repository/BaseRepository");
const SalesOrder = require("./salesOrder.model");

class SalesOrderRepository extends BaseRepository {

    constructor() {
        super(SalesOrder);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Sales Order Number
    |--------------------------------------------------------------------------
    */

    async findBySalesOrderNumber(salesOrderNumber) {

        return await this.model
            .findOne({
                salesOrderNumber,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("customer")
            .populate("account")
            .populate("salesPerson")
            .populate("items.product");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Customer
    |--------------------------------------------------------------------------
    */

    async findByCustomer(customerId) {

        return await this.model.find({

            customer: customerId,

            isDeleted: false

        }).sort({ orderDate: -1 });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Account
    |--------------------------------------------------------------------------
    */

    async findByAccount(accountId) {

        return await this.model.find({

            account: accountId,

            isDeleted: false

        }).sort({ orderDate: -1 });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Sales Person
    |--------------------------------------------------------------------------
    */

    async findBySalesPerson(employeeId) {

        return await this.model.find({

            salesPerson: employeeId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Approval Queue
    |--------------------------------------------------------------------------
    */

    async pendingApproval() {

        return await this.model.find({

            approvalStatus: {
                $in: [
                    "DRAFT",
                    "MAKER_APPROVED",
                    "CHECKER_APPROVED"
                ]
            },

            isDeleted: false

        });

    }

    async makerQueue() {

        return await this.model.find({

            approvalStatus: "DRAFT",

            isDeleted: false

        });

    }

    async checkerQueue() {

        return await this.model.find({

            approvalStatus: "MAKER_APPROVED",

            isDeleted: false

        });

    }

    async approverQueue() {

        return await this.model.find({

            approvalStatus: "CHECKER_APPROVED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Delivery Queue
    |--------------------------------------------------------------------------
    */

    async pendingDelivery() {

        return await this.model.find({

            deliveryStatus: {
                $ne: "DELIVERED"
            },

            orderStatus: {
                $ne: "CANCELLED"
            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Invoice Queue
    |--------------------------------------------------------------------------
    */

    async pendingInvoice() {

        return await this.model.find({

            invoiceStatus: "NOT_CREATED",

            approvalStatus: "APPROVED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Payment
    |--------------------------------------------------------------------------
    */

    async unpaidOrders() {

        return await this.model.find({

            paymentStatus: "UNPAID",

            isDeleted: false

        });

    }

    async paidOrders() {

        return await this.model.find({

            paymentStatus: "PAID",

            isDeleted: false

        });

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
                    salesOrderNumber: {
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
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total = await this.model.countDocuments({
            isDeleted: false
        });

        const approved = await this.model.countDocuments({
            approvalStatus: "APPROVED",
            isDeleted: false
        });

        const pendingApproval = await this.model.countDocuments({

            approvalStatus: {
                $ne: "APPROVED"
            },

            isDeleted: false

        });

        const unpaid = await this.model.countDocuments({

            paymentStatus: "UNPAID",

            isDeleted: false

        });

        const delivered = await this.model.countDocuments({

            deliveryStatus: "DELIVERED",

            isDeleted: false

        });

        return {

            total,

            approved,

            pendingApproval,

            unpaid,

            delivered

        };

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho Lookup
    |--------------------------------------------------------------------------
    */

    async findByZohoSalesOrderId(zohoSalesOrderId) {

        return await this.model.findOne({

            zohoSalesOrderId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Shopify Lookup
    |--------------------------------------------------------------------------
    */

    async findByShopifyOrderId(shopifyOrderId) {

        return await this.model.findOne({

            shopifyOrderId,

            isDeleted: false

        });

    }

}

module.exports = new SalesOrderRepository();