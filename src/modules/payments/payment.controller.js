const paymentService = require("./payment.service");

class PaymentController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const payment = await paymentService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Payment created successfully.",
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

    async findAll(req, res, next) {

        try {

            const payments = await paymentService.findAll(req.query);

            return res.json({
                success: true,
                data: payments
            });

        } catch (error) {
            next(error);
        }

    }

    async findById(req, res, next) {

        try {

            const payment = await paymentService.findById(req.params.id);

            return res.json({
                success: true,
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

    async update(req, res, next) {

        try {

            const payment = await paymentService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Payment updated successfully.",
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

    async delete(req, res, next) {

        try {

            await paymentService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Payment deleted successfully."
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

            const result = await paymentService.search(req.query.keyword);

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

    async findByPaymentNumber(req, res, next) {

        try {

            const result = await paymentService.findByPaymentNumber(
                req.params.paymentNumber
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async findBySalesOrder(req, res, next) {

        try {

            const result = await paymentService.findBySalesOrder(
                req.params.salesOrderId
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async findByCustomer(req, res, next) {

        try {

            const result = await paymentService.findByCustomer(
                req.params.customerId
            );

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
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics(req, res, next) {

        try {

            const stats = await paymentService.statistics();

            return res.json({
                success: true,
                data: stats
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

    async verifyPayment(req, res, next) {

        try {

            const payment = await paymentService.verifyPayment(
                req.params.id,
                req.user.id
            );

            return res.json({
                success: true,
                message: "Payment verified successfully.",
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

    async approvePayment(req, res, next) {

        try {

            const payment = await paymentService.approvePayment(
                req.params.id,
                req.user.id
            );

            return res.json({
                success: true,
                message: "Payment approved successfully.",
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

    async rejectPayment(req, res, next) {

        try {

            const payment = await paymentService.rejectPayment(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Payment rejected successfully.",
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Receipt
    |--------------------------------------------------------------------------
    */

    async generateReceipt(req, res, next) {

        try {

            const payment = await paymentService.generateReceipt(
                req.params.id
            );

            return res.json({
                success: true,
                message: "Receipt generated successfully.",
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Integration
    |--------------------------------------------------------------------------
    */

    async updateZohoPaymentId(req, res, next) {

        try {

            const payment = await paymentService.updateZohoPaymentId(
                req.params.id,
                req.body.zohoPaymentId
            );

            return res.json({
                success: true,
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

    async updateTallyVoucherId(req, res, next) {

        try {

            const payment = await paymentService.updateTallyVoucherId(
                req.params.id,
                req.body.tallyVoucherId
            );

            return res.json({
                success: true,
                data: payment
            });

        } catch (error) {
            next(error);
        }

    }

}

module.exports = new PaymentController();