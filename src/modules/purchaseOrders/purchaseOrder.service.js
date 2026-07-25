const BaseService = require("../../core/service/BaseService");
const purchaseOrderRepository = require("./purchaseOrder.repository");

class PurchaseOrderService extends BaseService {

    constructor() {
        super(purchaseOrderRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Purchase Order Number
    |--------------------------------------------------------------------------
    */

    async findByPurchaseOrderNumber(purchaseOrderNumber) {

        return await purchaseOrderRepository.findByPurchaseOrderNumber(
            purchaseOrderNumber
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Vendor
    |--------------------------------------------------------------------------
    */

    async findByVendor(vendorId) {

        return await purchaseOrderRepository.findByVendor(vendorId);

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Status
    |--------------------------------------------------------------------------
    */

    async findByStatus(orderStatus) {

        return await purchaseOrderRepository.findByStatus(orderStatus);

    }

    /*
    |--------------------------------------------------------------------------
    | Date Range
    |--------------------------------------------------------------------------
    */

    async findByDateRange(fromDate, toDate) {

        return await purchaseOrderRepository.findByDateRange(
            fromDate,
            toDate
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await purchaseOrderRepository.statistics();

    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {

        return await purchaseOrderRepository.search(keyword);

    }

    /*
    |--------------------------------------------------------------------------
    | Pending Receipts
    |--------------------------------------------------------------------------
    */

    async pendingReceipts() {

        return await purchaseOrderRepository.pendingReceipts();

    }

    /*
    |--------------------------------------------------------------------------
    | Fully Received Orders
    |--------------------------------------------------------------------------
    */

    async receivedOrders() {

        return await purchaseOrderRepository.receivedOrders();

    }

    /*
    |--------------------------------------------------------------------------
    | Approve Purchase Order
    |--------------------------------------------------------------------------
    */

    async approvePurchaseOrder(id, approverId) {

        return await this.update(id, {

            orderStatus: "APPROVED",

            approver: approverId

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Cancel Purchase Order
    |--------------------------------------------------------------------------
    */

    async cancelPurchaseOrder(id, remarks) {

        return await this.update(id, {

            orderStatus: "CANCELLED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Mark Partially Received
    |--------------------------------------------------------------------------
    */

    async markPartiallyReceived(id) {

        return await this.update(id, {

            orderStatus: "PARTIALLY_RECEIVED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Mark Fully Received
    |--------------------------------------------------------------------------
    */

    async markReceived(id) {

        return await this.update(id, {

            orderStatus: "RECEIVED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho Integration
    |--------------------------------------------------------------------------
    */

    async updateZohoPurchaseOrderId(
        id,
        zohoPurchaseOrderId
    ) {

        return await this.update(id, {

            zohoPurchaseOrderId

        });

    }

    async findByZohoPurchaseOrderId(
        zohoPurchaseOrderId
    ) {

        return await purchaseOrderRepository.findByZohoPurchaseOrderId(
            zohoPurchaseOrderId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Tally Integration
    |--------------------------------------------------------------------------
    */

    async updateTallyVoucherId(
        id,
        tallyVoucherId
    ) {

        return await this.update(id, {

            tallyVoucherId

        });

    }

    async findByTallyVoucherId(
        tallyVoucherId
    ) {

        return await purchaseOrderRepository.findByTallyVoucherId(
            tallyVoucherId
        );

    }

}

module.exports = new PurchaseOrderService();