const BaseService = require("../../core/service/BaseService");
const bomRepository = require("./bom.repository");

class BOMService extends BaseService {

    constructor() {
        super(bomRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByBOMNumber(bomNumber) {

        return await bomRepository.findByBOMNumber(
            bomNumber
        );

    }

    async findByFinishedProduct(productId) {

        return await bomRepository.findByFinishedProduct(
            productId
        );

    }

    async findActiveBOM(productId) {

        return await bomRepository.findActiveBOM(
            productId
        );

    }

    async findByProductionType(productionType) {

        return await bomRepository.findByProductionType(
            productionType
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Lifecycle
    |--------------------------------------------------------------------------
    */

    async createBOM(data) {

        data.status = "DRAFT";
        data.approvalStatus = "PENDING";

        return await this.create(data);

    }

    async activateBOM(id) {

        return await this.update(id, {

            status: "ACTIVE"

        });

    }

    async deactivateBOM(id) {

        return await this.update(id, {

            status: "INACTIVE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Approval Workflow
    |--------------------------------------------------------------------------
    */

    async approveBOM(id, approverId) {

        return await this.update(id, {

            approvalStatus: "APPROVED",

            approver: approverId,

            status: "ACTIVE"

        });

    }

    async rejectBOM(id, approverId, remarks = "") {

        return await this.update(id, {

            approvalStatus: "REJECTED",

            approver: approverId,

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Versioning
    |--------------------------------------------------------------------------
    */

    async cloneBOM(id) {

        const bom = await this.findById(id);

        if (!bom) {

            throw new Error("BOM not found.");

        }

        const clone = bom.toObject();

        delete clone._id;

        delete clone.createdAt;

        delete clone.updatedAt;

        clone.version = bom.version + 1;

        clone.status = "DRAFT";

        clone.approvalStatus = "PENDING";

        clone.bomNumber = `${bom.bomNumber}-V${clone.version}`;

        return await this.create(clone);

    }

    /*
    |--------------------------------------------------------------------------
    | Material Requirement Planning
    |--------------------------------------------------------------------------
    */

    async materialRequirement(productId, quantity) {

        return await bomRepository.materialRequirement(
            productId,
            quantity
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Yield
    |--------------------------------------------------------------------------
    */

    async yieldAnalysis() {

        return await bomRepository.yieldAnalysis();

    }

    /*
    |--------------------------------------------------------------------------
    | Production Validation
    |--------------------------------------------------------------------------
    */

    async validateForProduction(productId) {

        const bom = await this.findActiveBOM(productId);

        if (!bom) {

            throw new Error(
                "Approved Active BOM not found."
            );

        }

        return bom;

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await bomRepository.statistics();

    }

    async search(keyword) {

        return await bomRepository.search(
            keyword
        );

    }

}

module.exports = new BOMService();