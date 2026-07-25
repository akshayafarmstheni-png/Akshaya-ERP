const BaseService = require("../../core/service/BaseService");
const batchRepository = require("./batch.repository");

class BatchService extends BaseService {

    constructor() {
        super(batchRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByBatchNumber(batchNumber) {

        return await batchRepository.findByBatchNumber(
            batchNumber
        );

    }

    async findByLotNumber(lotNumber) {

        return await batchRepository.findByLotNumber(
            lotNumber
        );

    }

    async findByProduct(productId) {

        return await batchRepository.findByProduct(
            productId
        );

    }

    async findByWarehouse(warehouseId) {

        return await batchRepository.findByWarehouse(
            warehouseId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Batch Creation
    |--------------------------------------------------------------------------
    */

    async createBatch(data) {

        data.availableQuantity = data.quantity;

        data.reservedQuantity = 0;

        data.issuedQuantity = 0;

        data.returnedQuantity = 0;

        data.damagedQuantity = 0;

        data.status = "AVAILABLE";

        return await this.create(data);

    }

    /*
    |--------------------------------------------------------------------------
    | Batch Allocation
    |--------------------------------------------------------------------------
    */

    async allocateBatch(productId, quantity, method = "FIFO") {

        if (method === "FEFO") {

            return await batchRepository.fefoBatches(
                productId
            );

        }

        return await batchRepository.fifoBatches(
            productId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Reservation
    |--------------------------------------------------------------------------
    */

    async reserveBatch(batchId, quantity) {

        const batch = await this.findById(batchId);

        if (!batch) {

            throw new Error("Batch not found.");

        }

        if (batch.availableQuantity < quantity) {

            throw new Error("Insufficient stock.");

        }

        return await this.update(batchId, {

            availableQuantity:
                batch.availableQuantity - quantity,

            reservedQuantity:
                batch.reservedQuantity + quantity,

            status: "RESERVED"

        });

    }

    async releaseReservation(batchId, quantity) {

        const batch = await this.findById(batchId);

        if (!batch) {

            throw new Error("Batch not found.");

        }

        return await this.update(batchId, {

            availableQuantity:
                batch.availableQuantity + quantity,

            reservedQuantity:
                Math.max(0, batch.reservedQuantity - quantity),

            status: "AVAILABLE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Issue
    |--------------------------------------------------------------------------
    */

    async issueBatch(batchId, quantity) {

        const batch = await this.findById(batchId);

        if (!batch) {

            throw new Error("Batch not found.");

        }

        if (batch.reservedQuantity < quantity) {

            throw new Error(
                "Reserved quantity is insufficient."
            );

        }

        const remainingReserved =
            batch.reservedQuantity - quantity;

        return await this.update(batchId, {

            reservedQuantity: remainingReserved,

            issuedQuantity:
                batch.issuedQuantity + quantity,

            status:
                remainingReserved === 0
                    ? "ISSUED"
                    : "PARTIALLY_ISSUED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Receive Returns
    |--------------------------------------------------------------------------
    */

    async receiveReturnedBatch(batchId, quantity) {

        const batch = await this.findById(batchId);

        if (!batch) {

            throw new Error("Batch not found.");

        }

        return await this.update(batchId, {

            availableQuantity:
                batch.availableQuantity + quantity,

            returnedQuantity:
                batch.returnedQuantity + quantity,

            status: "AVAILABLE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Recall
    |--------------------------------------------------------------------------
    */

    async recallBatch(batchId, remarks = "") {

        return await this.update(batchId, {

            status: "RECALLED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Block / Unblock
    |--------------------------------------------------------------------------
    */

    async blockBatch(batchId, remarks = "") {

        return await this.update(batchId, {

            status: "BLOCKED",

            remarks

        });

    }

    async unblockBatch(batchId) {

        return await this.update(batchId, {

            status: "AVAILABLE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async expiredBatches() {

        return await batchRepository.expiredBatches();

    }

    async recalledBatches() {

        return await batchRepository.recalledBatches();

    }

    async batchTraceability(batchNumber) {

        return await batchRepository.batchTraceability(
            batchNumber
        );

    }

    async productGenealogy(productId) {

        return await batchRepository.productGenealogy(
            productId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await batchRepository.statistics();

    }

    async search(keyword) {

        return await batchRepository.search(
            keyword
        );

    }

}

module.exports = new BatchService();