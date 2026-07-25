const BaseRepository = require("../../core/repository/BaseRepository");
const PurchaseOrder = require("./purchaseOrder.model");

class PurchaseOrderRepository extends BaseRepository {

    constructor() {
        super(PurchaseOrder);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Purchase Order Number
    |--------------------------------------------------------------------------
    */

    async findByPurchaseOrderNumber(purchaseOrderNumber) {

        return await this.model
            .findOne({
                purchaseOrderNumber,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("vendor");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Vendor
    |--------------------------------------------------------------------------
    */

    async findByVendor(vendorId) {

        return await this.model
            .find({
                vendor: vendorId,
                isDeleted: false
            })
            .sort({ purchaseOrderDate: -1 });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Status
    |--------------------------------------------------------------------------
    */

    async findByStatus(orderStatus) {

        return await this.model.find({

            orderStatus,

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

            purchaseOrderDate: {

                $gte: new Date(fromDate),

                $lte: new Date(toDate)

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Pending Receipts
    |--------------------------------------------------------------------------
    */

    async pendingReceipts() {

        return await this.model.find({

            orderStatus: {

                $in: [
                    "APPROVED",
                    "PARTIALLY_RECEIVED"
                ]

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Fully Received Orders
    |--------------------------------------------------------------------------
    */

    async receivedOrders() {

        return await this.model.find({

            orderStatus: "RECEIVED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const totalPurchaseOrders =
            await this.model.countDocuments({
                isDeleted: false
            });

        const draftPurchaseOrders =
            await this.model.countDocuments({
                orderStatus: "DRAFT",
                isDeleted: false
            });

        const approvedPurchaseOrders =
            await this.model.countDocuments({
                orderStatus: "APPROVED",
                isDeleted: false
            });

        const receivedPurchaseOrders =
            await this.model.countDocuments({
                orderStatus: "RECEIVED",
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

            totalPurchaseOrders,

            draftPurchaseOrders,

            approvedPurchaseOrders,

            receivedPurchaseOrders,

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
                    purchaseOrderNumber: {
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
    | Zoho Lookup
    |--------------------------------------------------------------------------
    */

    async findByZohoPurchaseOrderId(zohoPurchaseOrderId) {

        return await this.model.findOne({

            zohoPurchaseOrderId,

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

module.exports = new PurchaseOrderRepository();