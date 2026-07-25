const invoiceService = require("./invoice.service");

class InvoiceController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const invoice = await invoiceService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Invoice created successfully.",
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

    async findAll(req, res, next) {

        try {

            const invoices = await invoiceService.findAll(req.query);

            return res.json({
                success: true,
                data: invoices
            });

        } catch (error) {
            next(error);
        }

    }

    async findById(req, res, next) {

        try {

            const invoice = await invoiceService.findById(req.params.id);

            return res.json({
                success: true,
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

    async update(req, res, next) {

        try {

            const invoice = await invoiceService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Invoice updated successfully.",
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

    async delete(req, res, next) {

        try {

            await invoiceService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Invoice deleted successfully."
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

            const result = await invoiceService.search(req.query.keyword);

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

    async findByInvoiceNumber(req, res, next) {

        try {

            const invoice = await invoiceService.findByInvoiceNumber(
                req.params.invoiceNumber
            );

            return res.json({
                success: true,
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

    async findByCustomer(req, res, next) {

        try {

            const invoices = await invoiceService.findByCustomer(
                req.params.customerId
            );

            return res.json({
                success: true,
                data: invoices
            });

        } catch (error) {
            next(error);
        }

    }

    async findBySalesOrder(req, res, next) {

        try {

            const invoices = await invoiceService.findBySalesOrder(
                req.params.salesOrderId
            );

            return res.json({
                success: true,
                data: invoices
            });

        } catch (error) {
            next(error);
        }

    }

    async findByPayment(req, res, next) {

        try {

            const invoices = await invoiceService.findByPayment(
                req.params.paymentId
            );

            return res.json({
                success: true,
                data: invoices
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

            const stats = await invoiceService.statistics();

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
    | Invoice Workflow
    |--------------------------------------------------------------------------
    */

    async approveInvoice(req, res, next) {

        try {

            const invoice = await invoiceService.approveInvoice(
                req.params.id,
                req.user.id
            );

            return res.json({
                success: true,
                message: "Invoice approved successfully.",
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

    async cancelInvoice(req, res, next) {

        try {

            const invoice = await invoiceService.cancelInvoice(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Invoice cancelled successfully.",
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

    async markAsSent(req, res, next) {

        try {

            const invoice = await invoiceService.markAsSent(
                req.params.id
            );

            return res.json({
                success: true,
                message: "Invoice marked as sent.",
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

    async markAsPaid(req, res, next) {

        try {

            const invoice = await invoiceService.markAsPaid(
                req.params.id
            );

            return res.json({
                success: true,
                message: "Invoice marked as paid.",
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | PDF
    |--------------------------------------------------------------------------
    */

    async generatePdf(req, res, next) {

        try {

            const invoice = await invoiceService.generatePdf(
                req.params.id,
                req.body.pdfUrl
            );

            return res.json({
                success: true,
                message: "Invoice PDF generated successfully.",
                data: invoice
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

    async updateZohoInvoiceId(req, res, next) {

        try {

            const invoice = await invoiceService.updateZohoInvoiceId(
                req.params.id,
                req.body.zohoInvoiceId
            );

            return res.json({
                success: true,
                data: invoice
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

            const invoice = await invoiceService.updateTallyVoucherId(
                req.params.id,
                req.body.tallyVoucherId
            );

            return res.json({
                success: true,
                data: invoice
            });

        } catch (error) {
            next(error);
        }

    }

}

module.exports = new InvoiceController();