const BaseController = require("../../core/controller/BaseController");
const salesOrderService = require("./salesOrder.service");

class SalesOrderController extends BaseController {

    constructor() {

        super(salesOrderService);

        this.findBySalesOrderNumber = this.findBySalesOrderNumber.bind(this);
        this.findByCustomer = this.findByCustomer.bind(this);
        this.findByAccount = this.findByAccount.bind(this);
        this.findBySalesPerson = this.findBySalesPerson.bind(this);

        this.search = this.search.bind(this);
        this.statistics = this.statistics.bind(this);

        this.pendingApproval = this.pendingApproval.bind(this);
        this.makerQueue = this.makerQueue.bind(this);
        this.checkerQueue = this.checkerQueue.bind(this);
        this.approverQueue = this.approverQueue.bind(this);

        this.pendingDelivery = this.pendingDelivery.bind(this);
        this.pendingInvoice = this.pendingInvoice.bind(this);

        this.unpaidOrders = this.unpaidOrders.bind(this);
        this.paidOrders = this.paidOrders.bind(this);

        this.makerApprove = this.makerApprove.bind(this);
        this.checkerApprove = this.checkerApprove.bind(this);
        this.finalApprove = this.finalApprove.bind(this);
        this.reject = this.reject.bind(this);

        this.confirmOrder = this.confirmOrder.bind(this);
        this.cancelOrder = this.cancelOrder.bind(this);

        this.updatePaymentStatus = this.updatePaymentStatus.bind(this);

        this.invoiceCreated = this.invoiceCreated.bind(this);

        this.assignDelivery = this.assignDelivery.bind(this);
        this.outForDelivery = this.outForDelivery.bind(this);
        this.delivered = this.delivered.bind(this);

        this.updateZohoSalesOrderId = this.updateZohoSalesOrderId.bind(this);
        this.updateShopifyOrderId = this.updateShopifyOrderId.bind(this);
    }

    async findBySalesOrderNumber(req, res, next) {
        try {
            const data = await salesOrderService.findBySalesOrderNumber(req.params.orderNumber);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async findByCustomer(req, res, next) {
        try {
            const data = await salesOrderService.findByCustomer(req.params.customerId);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async findByAccount(req, res, next) {
        try {
            const data = await salesOrderService.findByAccount(req.params.accountId);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async findBySalesPerson(req, res, next) {
        try {
            const data = await salesOrderService.findBySalesPerson(req.params.employeeId);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async search(req, res, next) {
        try {
            const keyword = req.query.keyword || "";
            const data = await salesOrderService.search(keyword);

            res.json({
                success: true,
                count: data.length,
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async statistics(req, res, next) {
        try {
            const data = await salesOrderService.statistics();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async pendingApproval(req, res, next) {
        try {
            const data = await salesOrderService.pendingApproval();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async makerQueue(req, res, next) {
        try {
            const data = await salesOrderService.makerQueue();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async checkerQueue(req, res, next) {
        try {
            const data = await salesOrderService.checkerQueue();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async approverQueue(req, res, next) {
        try {
            const data = await salesOrderService.approverQueue();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async pendingDelivery(req, res, next) {
        try {
            const data = await salesOrderService.pendingDelivery();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async pendingInvoice(req, res, next) {
        try {
            const data = await salesOrderService.pendingInvoice();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async unpaidOrders(req, res, next) {
        try {
            const data = await salesOrderService.unpaidOrders();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async paidOrders(req, res, next) {
        try {
            const data = await salesOrderService.paidOrders();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async makerApprove(req, res, next) {
        try {
            const data = await salesOrderService.makerApprove(req.params.id, req.user._id);

            res.json({
                success: true,
                message: "Maker approval completed.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async checkerApprove(req, res, next) {
        try {
            const data = await salesOrderService.checkerApprove(req.params.id, req.user._id);

            res.json({
                success: true,
                message: "Checker approval completed.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async finalApprove(req, res, next) {
        try {
            const data = await salesOrderService.finalApprove(req.params.id, req.user._id);

            res.json({
                success: true,
                message: "Sales Order approved successfully.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async reject(req, res, next) {
        try {
            const data = await salesOrderService.reject(req.params.id, req.body.remarks);

            res.json({
                success: true,
                message: "Sales Order rejected.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async confirmOrder(req, res, next) {
        try {
            const data = await salesOrderService.confirmOrder(req.params.id);

            res.json({
                success: true,
                message: "Order confirmed.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async cancelOrder(req, res, next) {
        try {
            const data = await salesOrderService.cancelOrder(req.params.id);

            res.json({
                success: true,
                message: "Order cancelled.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updatePaymentStatus(req, res, next) {
        try {
            const data = await salesOrderService.updatePaymentStatus(
                req.params.id,
                req.body.paymentStatus
            );

            res.json({
                success: true,
                message: "Payment status updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async invoiceCreated(req, res, next) {
        try {
            const data = await salesOrderService.invoiceCreated(
                req.params.id,
                req.body.invoiceId
            );

            res.json({
                success: true,
                message: "Invoice created successfully.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async assignDelivery(req, res, next) {
        try {
            const data = await salesOrderService.assignDelivery(req.params.id);

            res.json({
                success: true,
                message: "Delivery assigned.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async outForDelivery(req, res, next) {
        try {
            const data = await salesOrderService.outForDelivery(req.params.id);

            res.json({
                success: true,
                message: "Order is out for delivery.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async delivered(req, res, next) {
        try {
            const data = await salesOrderService.delivered(req.params.id);

            res.json({
                success: true,
                message: "Order delivered successfully.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updateZohoSalesOrderId(req, res, next) {
        try {
            const data = await salesOrderService.updateZohoSalesOrderId(
                req.params.id,
                req.body.zohoSalesOrderId
            );

            res.json({
                success: true,
                message: "Zoho Sales Order updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updateShopifyOrderId(req, res, next) {
        try {
            const data = await salesOrderService.updateShopifyOrderId(
                req.params.id,
                req.body.shopifyOrderId
            );

            res.json({
                success: true,
                message: "Shopify Order updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

}

module.exports = new SalesOrderController();