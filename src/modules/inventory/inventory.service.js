const BaseService = require("../../core/service/BaseService");
const inventoryRepository = require("./inventory.repository");

class InventoryService extends BaseService {

    constructor() {
        super(inventoryRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Product Lookup
    |--------------------------------------------------------------------------
    */

    async findByProduct(productId) {

        return await inventoryRepository.findByProduct(productId);

    }

    async findByWarehouse(warehouseId) {

        return await inventoryRepository.findByWarehouse(warehouseId);

    }

    async findByBatch(batchNumber) {

        return await inventoryRepository.findByBatch(batchNumber);

    }

    async findByLot(lotNumber) {

        return await inventoryRepository.findByLot(lotNumber);

    }

    /*
    |--------------------------------------------------------------------------
    | Stock In
    |--------------------------------------------------------------------------
    */

    async stockIn(id, quantity, rate = 0, remarks = "") {

        const inventory = await this.findById(id);

        if (!inventory) {
            throw new Error("Inventory record not found.");
        }

        const availableStock = inventory.availableStock + quantity;
        const stockIn = inventory.stockIn + quantity;
        const inventoryValue = availableStock * inventory.averageCost;

        inventory.transactions.push({

            transactionType: "PURCHASE",

            quantity,

            rate,

            amount: quantity * rate,

            remarks

        });

        return await this.update(id, {

            stockIn,

            availableStock,

            inventoryValue,

            transactions: inventory.transactions,

            lastStockUpdate: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Stock Out
    |--------------------------------------------------------------------------
    */

    async stockOut(id, quantity, remarks = "") {

        const inventory = await this.findById(id);

        if (!inventory) {
            throw new Error("Inventory record not found.");
        }

        if (inventory.availableStock < quantity) {
            throw new Error("Insufficient stock.");
        }

        const availableStock = inventory.availableStock - quantity;
        const stockOut = inventory.stockOut + quantity;
        const inventoryValue = availableStock * inventory.averageCost;

        inventory.transactions.push({

            transactionType: "SALES",

            quantity,

            rate: inventory.averageCost,

            amount: quantity * inventory.averageCost,

            remarks

        });

        return await this.update(id, {

            stockOut,

            availableStock,

            inventoryValue,

            transactions: inventory.transactions,

            lastStockUpdate: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Stock Adjustment
    |--------------------------------------------------------------------------
    */

    async stockAdjustment(id, quantity, remarks = "") {

        const inventory = await this.findById(id);

        if (!inventory) {
            throw new Error("Inventory record not found.");
        }

        const availableStock = inventory.availableStock + quantity;
        const inventoryValue = availableStock * inventory.averageCost;

        inventory.transactions.push({

            transactionType: "ADJUSTMENT",

            quantity,

            rate: inventory.averageCost,

            amount: quantity * inventory.averageCost,

            remarks

        });

        return await this.update(id, {

            availableStock,

            inventoryValue,

            transactions: inventory.transactions,

            lastStockUpdate: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Warehouse Transfer
    |--------------------------------------------------------------------------
    */

    async transferStock(id, warehouseId, remarks = "") {

        return await this.update(id, {

            warehouse: warehouseId,

            lastStockUpdate: new Date(),

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async lowStock() {

        return await inventoryRepository.lowStock();

    }

    async outOfStock() {

        return await inventoryRepository.outOfStock();

    }

    async expiringProducts(days = 30) {

        return await inventoryRepository.expiringProducts(days);

    }

    async stockValuation() {

        return await inventoryRepository.stockValuation();

    }

    async stockLedger(productId) {

        return await inventoryRepository.stockLedger(productId);

    }

    async search(keyword) {

        return await inventoryRepository.search(keyword);

    }

    async statistics() {

        return await inventoryRepository.statistics();

    }

}

module.exports = new InventoryService();