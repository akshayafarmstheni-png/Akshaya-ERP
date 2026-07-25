const BaseService = require("../../core/service/BaseService");
const salesOrderRepository = require("./salesOrder.repository");
const productRepository = require("../products/product.repository");

class SalesOrderService extends BaseService {

    constructor() {
        super(salesOrderRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findBySalesOrderNumber(orderNumber) {
        return await salesOrderRepository.findBySalesOrderNumber(orderNumber);
    }

    async findByCustomer(customerId) {
        return await salesOrderRepository.findByCustomer(customerId);
    }

    async findByAccount(accountId) {
        return await salesOrderRepository.findByAccount(accountId);
    }

    async findBySalesPerson(employeeId) {
        return await salesOrderRepository.findBySalesPerson(employeeId);
    }

    async search(keyword) {
        return await salesOrderRepository.search(keyword);
    }

    async statistics() {
        return await salesOrderRepository.statistics();
    }

    /*
    |--------------------------------------------------------------------------
    | Queues
    |--------------------------------------------------------------------------
    */

    async pendingApproval() {
        return await salesOrderRepository.pendingApproval();
    }

    async makerQueue() {
        return await salesOrderRepository.makerQueue();
    }

    async checkerQueue() {
        return await salesOrderRepository.checkerQueue();
    }

    async approverQueue() {
        return await salesOrderRepository.approverQueue();
    }

    async pendingDelivery() {
        return await salesOrderRepository.pendingDelivery();
    }

    async pendingInvoice() {
        return await salesOrderRepository.pendingInvoice();
    }

    async unpaidOrders() {
        return await salesOrderRepository.unpaidOrders();
    }

    async paidOrders() {
        return await salesOrderRepository.paidOrders();
    }

    /*
    |--------------------------------------------------------------------------
    | Approval Workflow
    |--------------------------------------------------------------------------
    */

    async makerApprove(id, userId) {

        return await this.repository.update(id, {

            approvalStatus: "MAKER_APPROVED",

            maker: userId,

            updatedAt: new Date()

        });

    }

    async checkerApprove(id, userId) {

        return await this.repository.update(id, {

            approvalStatus: "CHECKER_APPROVED",

            checker: userId,

            updatedAt: new Date()

        });

    }

    async finalApprove(id, userId) {

        return await this.repository.update(id, {

            approvalStatus: "APPROVED",

            approver: userId,

            updatedAt: new Date()

        });

    }

    async reject(id, remarks) {

        return await this.repository.update(id, {

            approvalStatus: "REJECTED",

            remarks,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Order Status
    |--------------------------------------------------------------------------
    */

    async confirmOrder(id) {

        return await this.repository.update(id, {

            orderStatus: "CONFIRMED"

        });

    }

    async cancelOrder(id) {

        return await this.repository.update(id, {

            orderStatus: "CANCELLED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Payment
    |--------------------------------------------------------------------------
    */

    async updatePaymentStatus(id, paymentStatus) {

        return await this.repository.update(id, {

            paymentStatus,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Invoice
    |--------------------------------------------------------------------------
    */

    async invoiceCreated(id, invoiceId) {

        return await this.repository.update(id, {

            invoiceStatus: "CREATED",

            zohoInvoiceId: invoiceId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Delivery
    |--------------------------------------------------------------------------
    */

    async assignDelivery(id) {

        return await this.repository.update(id, {

            deliveryStatus: "ASSIGNED",

            updatedAt: new Date()

        });

    }

    async outForDelivery(id) {

        return await this.repository.update(id, {

            deliveryStatus: "OUT_FOR_DELIVERY",

            updatedAt: new Date()

        });

    }

    async delivered(id) {

        return await this.repository.update(id, {

            deliveryStatus: "DELIVERED",

            orderStatus: "DELIVERED",

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Inventory
    |--------------------------------------------------------------------------
    */

    async deductStock(order) {

        for (const item of order.items) {

            const product =
                await productRepository.findById(item.product);

            if (!product) {
                throw new Error(
                    `Product not found : ${item.product}`
                );
            }

            if (product.currentStock < item.quantity) {
                throw new Error(
                    `${product.productName} has insufficient stock`
                );
            }

            await productRepository.update(product._id, {

                currentStock:
                    product.currentStock - item.quantity

            });

        }

        return true;

    }

    /*
    |--------------------------------------------------------------------------
    | Integration
    |--------------------------------------------------------------------------
    */

    async updateZohoSalesOrderId(id, zohoSalesOrderId) {

        return await this.repository.update(id, {

            zohoSalesOrderId,

            updatedAt: new Date()

        });

    }

    async updateShopifyOrderId(id, shopifyOrderId) {

        return await this.repository.update(id, {

            shopifyOrderId,

            updatedAt: new Date()

        });

    }

}

module.exports = new SalesOrderService();