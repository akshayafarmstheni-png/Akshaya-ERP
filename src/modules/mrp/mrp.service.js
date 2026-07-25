const BaseService = require("../../core/service/BaseService");
const mrpRepository = require("./mrp.repository");

const bomService = require("../bom/bom.service");

// Future integrations
// const inventoryService = require("../inventory/inventory.service");
// const purchaseRequisitionService = require("../purchaseRequisition/purchaseRequisition.service");

class MRPService extends BaseService {

    constructor() {
        super(mrpRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByMRPNumber(mrpNumber) {

        return await mrpRepository.findByMRPNumber(
            mrpNumber
        );

    }

    async findByProduction(productionId) {

        return await mrpRepository.findByProduction(
            productionId
        );

    }

    async findByFinishedProduct(productId) {

        return await mrpRepository.findByFinishedProduct(
            productId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Generate MRP
    |--------------------------------------------------------------------------
    */

    async generateMRP(data) {

        const materials =
            await bomService.materialRequirement(

                data.finishedProduct,

                data.plannedProductionQuantity

            );

        data.materials = materials;

        data.totalItems = materials.length;

        data.totalShortageItems = materials.filter(

            item => item.shortageQuantity > 0

        ).length;

        data.status = "CALCULATED";

        return await this.create(data);

    }

    /*
    |--------------------------------------------------------------------------
    | Inventory Availability
    |--------------------------------------------------------------------------
    */

    async checkMaterialAvailability(id) {

        const mrp = await this.findById(id);

        if (!mrp) {

            throw new Error("MRP not found.");

        }

        /*
            Future Inventory Integration

            Loop through each material.

            Fetch current stock.

            Calculate shortage.

            Update purchaseRequired.

        */

        return mrp;

    }

    /*
    |--------------------------------------------------------------------------
    | Material Reservation
    |--------------------------------------------------------------------------
    */

    async reserveMaterials(id) {

        const mrp = await this.findById(id);

        if (!mrp) {

            throw new Error("MRP not found.");

        }

        /*
            inventoryService.reserveStock(...)
        */

        return await this.update(id, {

            status: "RESERVED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Purchase Planning
    |--------------------------------------------------------------------------
    */

    async createPurchaseRequisition(id) {

        const mrp = await this.findById(id);

        if (!mrp) {

            throw new Error("MRP not found.");

        }

        /*
            purchaseRequisitionService.create(...)
        */

        return await this.update(id, {

            status: "PURCHASE_REQUEST_CREATED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Complete
    |--------------------------------------------------------------------------
    */

    async completeMRP(id) {

        return await this.update(id, {

            status: "COMPLETED"

        });

    }

    async cancelMRP(id, remarks = "") {

        return await this.update(id, {

            status: "CANCELLED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async mrpRegister(startDate, endDate) {

        return await mrpRepository.mrpRegister(

            startDate,

            endDate

        );

    }

    async shortageReport() {

        return await mrpRepository.shortageReport();

    }

    async purchaseRequirementReport() {

        return await mrpRepository.purchaseRequirementReport();

    }

    async reservedMaterials() {

        return await mrpRepository.reservedMaterials();

    }

    async inventoryAllocation() {

        return await mrpRepository.inventoryAllocation();

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await mrpRepository.statistics();

    }

    async search(keyword) {

        return await mrpRepository.search(

            keyword

        );

    }

}

module.exports = new MRPService();