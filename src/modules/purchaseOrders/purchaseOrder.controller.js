const purchaseOrderService = require("./purchaseOrder.service");

class PurchaseOrderController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const purchaseOrder = await purchaseOrderService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Purchase Order created successfully.",
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    async findAll(req, res, next) {

        try {

            const purchaseOrders = await purchaseOrderService.findAll(req.query);

            return res.json({
                success: true,
                data: purchaseOrders
            });

        } catch (error) {
            next(error);
        }

    }

    async findById(req, res, next) {

        try {

            const purchaseOrder = await purchaseOrderService.findById(req.params.id);

            return res.json({
                success: true,
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    async update(req, res, next) {

        try {

            const purchaseOrder = await purchaseOrderService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Purchase Order updated successfully.",
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    async delete(req, res, next) {

        try {

            await purchaseOrderService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Purchase Order deleted successfully."
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(req, res, next) {

        try {

            const result = await purchaseOrderService.search(req.query.keyword);

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByPurchaseOrderNumber(req, res, next) {

        try {

            const purchaseOrder =
                await purchaseOrderService.findByPurchaseOrderNumber(
                    req.params.purchaseOrderNumber
                );

            return res.json({
                success: true,
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    async findByVendor(req, res, next) {

        try {

            const purchaseOrders =
                await purchaseOrderService.findByVendor(
                    req.params.vendorId
                );

            return res.json({
                success: true,
                data: purchaseOrders
            });

        } catch (error) {
            next(error);
        }

    }

    async findByStatus(req, res, next) {

        try {

            const purchaseOrders =
                await purchaseOrderService.findByStatus(
                    req.params.status
                );

            return res.json({
                success: true,
                data: purchaseOrders
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics(req, res, next) {

        try {

            const statistics =
                await purchaseOrderService.statistics();

            return res.json({
                success: true,
                data: statistics
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Receipt Status
    |--------------------------------------------------------------------------
    */

    async pendingReceipts(req, res, next) {

        try {

            const result =
                await purchaseOrderService.pendingReceipts();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async receivedOrders(req, res, next) {

        try {

            const result =
                await purchaseOrderService.receivedOrders();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Workflow
    |--------------------------------------------------------------------------
    */

    async approvePurchaseOrder(req, res, next) {

        try {

            const purchaseOrder =
                await purchaseOrderService.approvePurchaseOrder(
                    req.params.id,
                    req.user.id
                );

            return res.json({
                success: true,
                message: "Purchase Order approved successfully.",
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    async cancelPurchaseOrder(req, res, next) {

        try {

            const purchaseOrder =
                await purchaseOrderService.cancelPurchaseOrder(
                    req.params.id,
                    req.body.remarks
                );

            return res.json({
                success: true,
                message: "Purchase Order cancelled successfully.",
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    async markPartiallyReceived(req, res, next) {

        try {

            const purchaseOrder =
                await purchaseOrderService.markPartiallyReceived(
                    req.params.id
                );

            return res.json({
                success: true,
                message: "Purchase Order marked as Partially Received.",
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    async markReceived(req, res, next) {

        try {

            const purchaseOrder =
                await purchaseOrderService.markReceived(
                    req.params.id
                );

            return res.json({
                success: true,
                message: "Purchase Order marked as Received.",
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho Integration
    |--------------------------------------------------------------------------
    */

    async updateZohoPurchaseOrderId(req, res, next) {

        try {

            const purchaseOrder =
                await purchaseOrderService.updateZohoPurchaseOrderId(
                    req.params.id,
                    req.body.zohoPurchaseOrderId
                );

            return res.json({
                success: true,
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Tally Integration
    |--------------------------------------------------------------------------
    */

    async updateTallyVoucherId(req, res, next) {

        try {

            const purchaseOrder =
                await purchaseOrderService.updateTallyVoucherId(
                    req.params.id,
                    req.body.tallyVoucherId
                );

            return res.json({
                success: true,
                data: purchaseOrder
            });

        } catch (error) {
            next(error);
        }

    }

}

module.exports = new PurchaseOrderController();