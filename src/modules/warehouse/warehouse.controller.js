const warehouseService = require("./warehouse.service");

class WarehouseController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const warehouse = await warehouseService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Warehouse created successfully.",
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async findAll(req, res, next) {

        try {

            const warehouses = await warehouseService.findAll(req.query);

            return res.json({
                success: true,
                data: warehouses
            });

        } catch (error) {
            next(error);
        }

    }

    async findById(req, res, next) {

        try {

            const warehouse = await warehouseService.findById(req.params.id);

            return res.json({
                success: true,
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async update(req, res, next) {

        try {

            const warehouse = await warehouseService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Warehouse updated successfully.",
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async delete(req, res, next) {

        try {

            await warehouseService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Warehouse deleted successfully."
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

    async findByWarehouseCode(req, res, next) {

        try {

            const warehouse =
                await warehouseService.findByWarehouseCode(
                    req.params.warehouseCode
                );

            return res.json({
                success: true,
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async findByWarehouseName(req, res, next) {

        try {

            const warehouse =
                await warehouseService.findByWarehouseName(
                    req.params.warehouseName
                );

            return res.json({
                success: true,
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async findByBranch(req, res, next) {

        try {

            const warehouses =
                await warehouseService.findByBranch(
                    req.params.branchId
                );

            return res.json({
                success: true,
                data: warehouses
            });

        } catch (error) {
            next(error);
        }

    }

    async activeWarehouses(req, res, next) {

        try {

            const warehouses =
                await warehouseService.activeWarehouses();

            return res.json({
                success: true,
                data: warehouses
            });

        } catch (error) {
            next(error);
        }

    }

    async temperatureControlled(req, res, next) {

        try {

            const warehouses =
                await warehouseService.temperatureControlled();

            return res.json({
                success: true,
                data: warehouses
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Warehouse Status
    |--------------------------------------------------------------------------
    */

    async activateWarehouse(req, res, next) {

        try {

            const warehouse =
                await warehouseService.activateWarehouse(
                    req.params.id
                );

            return res.json({
                success: true,
                message: "Warehouse activated successfully.",
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async deactivateWarehouse(req, res, next) {

        try {

            const warehouse =
                await warehouseService.deactivateWarehouse(
                    req.params.id
                );

            return res.json({
                success: true,
                message: "Warehouse deactivated successfully.",
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async maintenanceMode(req, res, next) {

        try {

            const warehouse =
                await warehouseService.maintenanceMode(
                    req.params.id,
                    req.body.remarks
                );

            return res.json({
                success: true,
                message: "Warehouse moved to maintenance mode.",
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Capacity
    |--------------------------------------------------------------------------
    */

    async updateCapacity(req, res, next) {

        try {

            const warehouse =
                await warehouseService.updateCapacity(
                    req.params.id,
                    req.body.utilizedCapacity,
                    req.body.availableCapacity
                );

            return res.json({
                success: true,
                message: "Capacity updated successfully.",
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async increaseCapacity(req, res, next) {

        try {

            const warehouse =
                await warehouseService.increaseCapacity(
                    req.params.id,
                    req.body.quantity
                );

            return res.json({
                success: true,
                message: "Warehouse capacity updated successfully.",
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    async decreaseCapacity(req, res, next) {

        try {

            const warehouse =
                await warehouseService.decreaseCapacity(
                    req.params.id,
                    req.body.quantity
                );

            return res.json({
                success: true,
                message: "Warehouse capacity updated successfully.",
                data: warehouse
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async capacityReport(req, res, next) {

        try {

            const report =
                await warehouseService.capacityReport();

            return res.json({
                success: true,
                data: report
            });

        } catch (error) {
            next(error);
        }

    }

    async statistics(req, res, next) {

        try {

            const statistics =
                await warehouseService.statistics();

            return res.json({
                success: true,
                data: statistics
            });

        } catch (error) {
            next(error);
        }

    }

    async search(req, res, next) {

        try {

            const result =
                await warehouseService.search(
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

module.exports = new WarehouseController();