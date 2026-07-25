const BaseService = require("../../core/service/BaseService");
const assetRepository = require("./asset.repository");

class AssetService extends BaseService {

    constructor() {
        super(assetRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByAssetNumber(assetNumber) {

        return await assetRepository.findByAssetNumber(
            assetNumber
        );

    }

    async findBySerialNumber(serialNumber) {

        return await assetRepository.findBySerialNumber(
            serialNumber
        );

    }

    async findByEmployee(employeeId) {

        return await assetRepository.findByEmployee(
            employeeId
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Asset Assignment
    |--------------------------------------------------------------------------
    */

    async assignAsset(id, employeeId, assignedDate = new Date()) {

        return await this.update(id, {

            assignedTo: employeeId,

            assignedDate,

            assetStatus: "ASSIGNED"

        });

    }

    async returnAsset(id, returnDate = new Date()) {

        return await this.update(id, {

            assignedTo: null,

            assignedDate: null,

            returnDate,

            assetStatus: "AVAILABLE"

        });

    }

    async transferAsset(id, employeeId) {

        return await this.update(id, {

            assignedTo: employeeId,

            assignedDate: new Date(),

            assetStatus: "ASSIGNED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Maintenance
    |--------------------------------------------------------------------------
    */

    async scheduleMaintenance(id, maintenanceDueDate) {

        return await this.update(id, {

            maintenanceDueDate,

            assetStatus: "UNDER_MAINTENANCE"

        });

    }

    async completeMaintenance(id) {

        return await this.update(id, {

            assetStatus: "AVAILABLE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Depreciation
    |--------------------------------------------------------------------------
    */

    calculateDepreciation(asset) {

        const depreciationAmount =

            asset.purchaseCost *

            (asset.depreciationRate / 100);

        return Math.max(

            0,

            asset.currentValue - depreciationAmount

        );

    }

    async updateDepreciation(id) {

        const asset = await this.findById(id);

        if (!asset) {

            throw new Error("Asset not found.");

        }

        const currentValue =

            this.calculateDepreciation(asset);

        return await this.update(id, {

            currentValue

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Disposal
    |--------------------------------------------------------------------------
    */

    async disposeAsset(id, remarks = "") {

        return await this.update(id, {

            assetStatus: "DISPOSED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async availableAssets() {

        return await assetRepository.availableAssets();

    }

    async assignedAssets() {

        return await assetRepository.assignedAssets();

    }

    async maintenanceDueAssets() {

        return await assetRepository.maintenanceDueAssets();

    }

    async warrantyExpiring(days = 30) {

        return await assetRepository.warrantyExpiring(
            days
        );

    }

    async assetRegister() {

        return await assetRepository.assetRegister();

    }

    async depreciationReport() {

        return await assetRepository.depreciationReport();

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await assetRepository.statistics();

    }

    async search(keyword) {

        return await assetRepository.search(keyword);

    }

}

module.exports = new AssetService();