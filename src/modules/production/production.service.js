const BaseService = require("../../core/service/BaseService");
const productionRepository = require("./production.repository");

class ProductionService extends BaseService {

    constructor() {
        super(productionRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByProductionNumber(productionNumber) {

        return await productionRepository.findByProductionNumber(
            productionNumber
        );

    }

    async findByBatchNumber(batchNumber) {

        return await productionRepository.findByBatchNumber(
            batchNumber
        );

    }

    async findByProduct(productId) {

        return await productionRepository.findByProduct(
            productId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Production Planning
    |--------------------------------------------------------------------------
    */

    async createProduction(data) {

        data.productionStatus = "PLANNED";

        return await this.create(data);

    }

    async startProduction(id) {

        return await this.update(id, {

            productionStatus: "IN_PROGRESS",

            startTime: new Date()

        });

    }

    async completeProduction(id, actualQuantity, wastageQuantity = 0) {

        return await this.update(id, {

            actualQuantity,

            wastageQuantity,

            endTime: new Date(),

            productionStatus: "COMPLETED",

            qcStatus: "PENDING"

        });

    }

    async cancelProduction(id, remarks = "") {

        return await this.update(id, {

            productionStatus: "CANCELLED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Quality Control
    |--------------------------------------------------------------------------
    */

    async approveQC(id, approvedBy) {

        return await this.update(id, {

            qcStatus: "APPROVED",

            productionStatus: "QC_APPROVED",

            approvedBy

        });

    }

    async rejectQC(id, approvedBy, remarks = "") {

        return await this.update(id, {

            qcStatus: "REJECTED",

            productionStatus: "REJECTED",

            approvedBy,

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Inventory Integration
    |--------------------------------------------------------------------------
    */

    async consumeRawMaterials(id) {

        const production = await this.findById(id);

        if (!production) {

            throw new Error("Production batch not found.");

        }

        /*
            Inventory deduction logic goes here.

            Example:
            inventoryService.issueMaterial(
                production.rawMaterials
            );
        */

        return production;

    }

    async receiveFinishedGoods(id) {

        const production = await this.findById(id);

        if (!production) {

            throw new Error("Production batch not found.");

        }

        /*
            Inventory receipt logic goes here.

            Example:
            inventoryService.receiveFinishedGoods(
                production.finishedProduct,
                production.actualQuantity
            );
        */

        return production;

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async productionRegister(startDate, endDate) {

        return await productionRepository.productionRegister(
            startDate,
            endDate
        );

    }

    async dailyProduction(date) {

        return await productionRepository.dailyProduction(
            date
        );

    }

    async batchTraceability(batchNumber) {

        return await productionRepository.batchTraceability(
            batchNumber
        );

    }

    async materialConsumption(startDate, endDate) {

        return await productionRepository.materialConsumption(
            startDate,
            endDate
        );

    }

    async wastageReport(startDate, endDate) {

        return await productionRepository.wastageReport(
            startDate,
            endDate
        );

    }

    async qcPending() {

        return await productionRepository.qcPending();

    }

    async productionCostSummary(startDate, endDate) {

        return await productionRepository.productionCostSummary(
            startDate,
            endDate
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await productionRepository.statistics();

    }

    async search(keyword) {

        return await productionRepository.search(
            keyword
        );

    }

}

module.exports = new ProductionService();