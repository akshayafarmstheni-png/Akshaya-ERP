const deliveryService = require("./delivery.service");

class DeliveryController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const delivery = await deliveryService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Delivery created successfully.",
                data: delivery
            });

        } catch (error) {
            next(error);
        }

    }

    async findAll(req, res, next) {

        try {

            const deliveries = await deliveryService.findAll(req.query);

            return res.json({
                success: true,
                data: deliveries
            });

        } catch (error) {
            next(error);
        }

    }

    async findById(req, res, next) {

        try {

            const delivery = await deliveryService.findById(req.params.id);

            return res.json({
                success: true,
                data: delivery
            });

        } catch (error) {
            next(error);
        }

    }

    async update(req, res, next) {

        try {

            const delivery = await deliveryService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Delivery updated successfully.",
                data: delivery
            });

        } catch (error) {
            next(error);
        }

    }

    async delete(req, res, next) {

        try {

            await deliveryService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Delivery deleted successfully."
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

    async findByDeliveryNumber(req, res, next) {

        try {

            const result = await deliveryService.findByDeliveryNumber(
                req.params.deliveryNumber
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

            const result = await deliveryService.findBySalesOrder(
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

            const result = await deliveryService.findByCustomer(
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

    async findByDeliveryBoy(req, res, next) {

        try {

            const result = await deliveryService.findByDeliveryBoy(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async findByRoute(req, res, next) {

        try {

            const result = await deliveryService.findByRoute(
                req.params.routeName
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
    | Workflow
    |--------------------------------------------------------------------------
    */

    async assignDeliveryBoy(req, res, next) {

        try {

            const result = await deliveryService.assignDeliveryBoy(
                req.params.id,
                req.body.deliveryBoyId
            );

            return res.json({
                success: true,
                message: "Delivery boy assigned successfully.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async dispatch(req, res, next) {

        try {

            const result = await deliveryService.dispatch(req.params.id);

            return res.json({
                success: true,
                message: "Order dispatched successfully.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async startDelivery(req, res, next) {

        try {

            const result = await deliveryService.startDelivery(req.params.id);

            return res.json({
                success: true,
                message: "Delivery started successfully.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async markDelivered(req, res, next) {

        try {

            const result = await deliveryService.markDelivered(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Delivery completed successfully.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async markFailed(req, res, next) {

        try {

            const result = await deliveryService.markFailed(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Delivery marked as failed.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async returnToWarehouse(req, res, next) {

        try {

            const result = await deliveryService.returnToWarehouse(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Returned to warehouse.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async verifyOTP(req, res, next) {

        try {

            const result = await deliveryService.verifyOTP(req.params.id);

            return res.json({
                success: true,
                message: "OTP verified successfully.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async uploadProof(req, res, next) {

        try {

            const result = await deliveryService.uploadProof(
                req.params.id,
                req.body.deliveryProofImage,
                req.body.customerSignature
            );

            return res.json({
                success: true,
                message: "Proof of delivery uploaded.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async updateLocation(req, res, next) {

        try {

            const result = await deliveryService.updateLocation(
                req.params.id,
                req.body.latitude,
                req.body.longitude
            );

            return res.json({
                success: true,
                message: "Location updated successfully.",
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async assignRoute(req, res, next) {

        try {

            const result = await deliveryService.assignRoute(
                req.params.id,
                req.body.routeName
            );

            return res.json({
                success: true,
                message: "Route assigned successfully.",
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

    async todaysDeliveries(req, res, next) {

        try {

            const result = await deliveryService.todaysDeliveries();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async pendingDeliveries(req, res, next) {

        try {

            const result = await deliveryService.pendingDeliveries();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async outForDelivery(req, res, next) {

        try {

            const result = await deliveryService.outForDelivery();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async delivered(req, res, next) {

        try {

            const result = await deliveryService.delivered();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async failed(req, res, next) {

        try {

            const result = await deliveryService.failed();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async statistics(req, res, next) {

        try {

            const result = await deliveryService.statistics();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async search(req, res, next) {

        try {

            const result = await deliveryService.search(
                req.query.keyword
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

}

module.exports = new DeliveryController();