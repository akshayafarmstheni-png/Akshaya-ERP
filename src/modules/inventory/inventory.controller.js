const inventoryService = require("./inventory.service");

class InventoryController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const inventory = await inventoryService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Inventory created successfully.",
                data: inventory
            });

        } catch (error) {
            next(error);
        }

    }

    async findAll(req, res, next) {

        try {

            const inventories = await inventoryService.findAll(req.query);

            return res.json({
                success: true,
                data: inventories
            });

        } catch (error) {
            next(error);
        }

    }

    async findById(req, res, next) {

        try {

            const inventory = await inventoryService.findById(req.params.id);

            return res.json({
                success: true,
                data: inventory
            });

        } catch (error) {
            next(error);
        }

    }

    async update(req, res, next) {

        try {

            const inventory = await inventoryService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Inventory updated successfully.",
                data: inventory
            });

        } catch (error) {
            next(error);
        }

    }

    async delete(req, res, next) {

        try {

            await inventoryService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Inventory deleted successfully."
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Product Lookup
    |--------------------------------------------------------------------------
    */

    async findByProduct(req, res, next) {

        try {

            const inventory = await inventoryService.findByProduct(
                req.params.productId
            );

            return res.json({
                success: true,
                data: inventory
            });

        } catch (error) {
            next(error);
        }

    }

    async findByWarehouse(req, res, next) {

        try {

            const inventories = await inventoryService.findByWarehouse(
                req.params.warehouseId
            );

            return res.json({
                success: true,
                data: inventories
            });

        } catch (error) {
            next(error);
        }

    }

    async findByBatch(req, res, next) {

        try {

            const inventories = await inventoryService.findByBatch(
                req.params.batchNumber
            );

            return res.json({
                success: true,
                data: inventories
            });

        } catch (error) {
            next(error);
        }

    }

    async findByLot(req, res, next) {

        try {

            const inventories = await inventoryService.findByLot(
                req.params.lotNumber
            );

            return res.json({
                success: true,
                data: inventories
            });

        } catch (error) {
            next(error);
        }

    }

    /*
    |--------------------------------------------------------------------------
    | Stock Transactions
    |--------------------------------------------------------------------------
    */

    async stockIn(req, res, next) {

        try {

            const inventory = await inventoryService.stockIn(
                req.params.id,
                req.body.quantity,
                req.body.rate,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Stock added successfully.",
                data: inventory
            });

        } catch (error) {
            next(error);
        }

    }

    async stockOut(req, res, next) {

        try {

            const inventory = await inventoryService.stockOut(
                req.params.id,
                req.body.quantity,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Stock issued successfully.",
                data: inventory
            });

        } catch (error) {
            next(error);
        }

    }

    async stockAdjustment(req, res, next) {

        try {

            const inventory = await inventoryService.stockAdjustment(
                req.params.id,
                req.body.quantity,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Stock adjusted successfully.",
                data: inventory
            });

        } catch (error) {
            next(error);
        }

    }

    async transferStock(req, res, next) {

        try {

            const inventory = await inventoryService.transferStock(
                req.params.id,
                req.body.warehouseId,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Stock transferred successfully.",
                data: inventory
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

    async lowStock(req, res, next) {

        try {

            const result = await inventoryService.lowStock();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async outOfStock(req, res, next) {

        try {

            const result = await inventoryService.outOfStock();

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async expiringProducts(req, res, next) {

        try {

            const result = await inventoryService.expiringProducts(
                req.query.days || 30
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async stockLedger(req, res, next) {

        try {

            const result = await inventoryService.stockLedger(
                req.params.productId
            );

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }

    }

    async stockValuation(req, res, next) {

        try {

            const value = await inventoryService.stockValuation();

            return res.json({
                success: true,
                data: {
                    inventoryValue: value
                }
            });

        } catch (error) {
            next(error);
        }

    }

    async search(req, res, next) {

        try {

            const result = await inventoryService.search(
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

    async statistics(req, res, next) {

        try {

            const stats = await inventoryService.statistics();

            return res.json({
                success: true,
                data: stats
            });

        } catch (error) {
            next(error);
        }

    }

}

module.exports = new InventoryController();