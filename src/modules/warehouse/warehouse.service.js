const BaseService = require("../../core/service/BaseService");
const warehouseRepository = require("./warehouse.repository");

class WarehouseService extends BaseService {

    constructor() {
        super(warehouseRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByWarehouseCode(warehouseCode) {

        return await warehouseRepository.findByWarehouseCode(
            warehouseCode
        );

    }

    async findByWarehouseName(warehouseName) {

        return await warehouseRepository.findByWarehouseName(
            warehouseName
        );

    }

    async findByBranch(branchId) {

        return await warehouseRepository.findByBranch(branchId);

    }

    async activeWarehouses() {

        return await warehouseRepository.activeWarehouses();

    }

    async temperatureControlled() {

        return await warehouseRepository.temperatureControlled();

    }

    /*
    |--------------------------------------------------------------------------
    | Warehouse Status
    |--------------------------------------------------------------------------
    */

    async activateWarehouse(id) {

        return await this.update(id, {

            status: "ACTIVE"

        });

    }

    async deactivateWarehouse(id) {

        return await this.update(id, {

            status: "INACTIVE"

        });

    }

    async maintenanceMode(id, remarks = "") {

        return await this.update(id, {

            status: "UNDER_MAINTENANCE",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Capacity Management
    |--------------------------------------------------------------------------
    */

    async updateCapacity(
        id,
        utilizedCapacity,
        availableCapacity
    ) {

        return await this.update(id, {

            utilizedCapacity,

            availableCapacity

        });

    }

    async increaseCapacity(id, quantity) {

        const warehouse = await this.findById(id);

        if (!warehouse) {
            throw new Error("Warehouse not found.");
        }

        const utilizedCapacity =
            warehouse.utilizedCapacity + quantity;

        const availableCapacity =
            warehouse.totalCapacity - utilizedCapacity;

        return await this.update(id, {

            utilizedCapacity,

            availableCapacity

        });

    }

    async decreaseCapacity(id, quantity) {

        const warehouse = await this.findById(id);

        if (!warehouse) {
            throw new Error("Warehouse not found.");
        }

        const utilizedCapacity =
            Math.max(
                0,
                warehouse.utilizedCapacity - quantity
            );

        const availableCapacity =
            warehouse.totalCapacity - utilizedCapacity;

        return await this.update(id, {

            utilizedCapacity,

            availableCapacity

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async capacityReport() {

        return await warehouseRepository.capacityReport();

    }

    async statistics() {

        return await warehouseRepository.statistics();

    }

    async search(keyword) {

        return await warehouseRepository.search(keyword);

    }

}

module.exports = new WarehouseService();