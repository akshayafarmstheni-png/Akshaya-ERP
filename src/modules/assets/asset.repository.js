const BaseRepository = require("../../core/repository/BaseRepository");
const Asset = require("./asset.model");

class AssetRepository extends BaseRepository {

    constructor() {
        super(Asset);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByAssetNumber(assetNumber) {

        return await this.model
            .findOne({
                assetNumber,
                isDeleted: false
            })
            .populate("company branch assignedTo supplier");

    }

    async findBySerialNumber(serialNumber) {

        return await this.model
            .findOne({
                serialNumber,
                isDeleted: false
            })
            .populate("company branch assignedTo supplier");

    }

    async findByEmployee(employeeId) {

        return await this.model
            .find({
                assignedTo: employeeId,
                isDeleted: false
            })
            .populate("assignedTo supplier")
            .sort({
                assignedDate: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Asset Status
    |--------------------------------------------------------------------------
    */

    async availableAssets() {

        return await this.model
            .find({
                assetStatus: "AVAILABLE",
                isDeleted: false
            })
            .sort({
                assetName: 1
            });

    }

    async assignedAssets() {

        return await this.model
            .find({
                assetStatus: "ASSIGNED",
                isDeleted: false
            })
            .populate("assignedTo")
            .sort({
                assignedDate: -1
            });

    }

    async maintenanceDueAssets() {

        return await this.model
            .find({
                maintenanceDueDate: {
                    $lte: new Date()
                },
                assetStatus: {
                    $ne: "DISPOSED"
                },
                isDeleted: false
            })
            .populate("assignedTo");

    }

    async warrantyExpiring(days = 30) {

        const expiryDate = new Date();

        expiryDate.setDate(
            expiryDate.getDate() + days
        );

        return await this.model.find({

            warrantyEnd: {

                $lte: expiryDate,

                $gte: new Date()

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async assetRegister() {

        return await this.model
            .find({
                isDeleted: false
            })
            .populate("assignedTo supplier")
            .sort({
                assetCategory: 1,
                assetName: 1
            });

    }

    async depreciationReport() {

        return await this.model.find({

            isDeleted: false

        }).select(

            "assetNumber assetName purchaseCost currentValue depreciationRate"

        );

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total = await this.model.countDocuments({
            isDeleted: false
        });

        const available = await this.model.countDocuments({
            assetStatus: "AVAILABLE",
            isDeleted: false
        });

        const assigned = await this.model.countDocuments({
            assetStatus: "ASSIGNED",
            isDeleted: false
        });

        const maintenance = await this.model.countDocuments({
            assetStatus: "UNDER_MAINTENANCE",
            isDeleted: false
        });

        const disposed = await this.model.countDocuments({
            assetStatus: "DISPOSED",
            isDeleted: false
        });

        const assetValue = await this.model.aggregate([

            {
                $match: {
                    isDeleted: false
                }
            },

            {
                $group: {
                    _id: null,
                    totalValue: {
                        $sum: "$currentValue"
                    }
                }
            }

        ]);

        return {

            total,

            available,

            assigned,

            maintenance,

            disposed,

            totalAssetValue:

                assetValue.length > 0

                    ? assetValue[0].totalValue

                    : 0

        };

    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {

        return await this.model.find({

            isDeleted: false,

            $or: [

                {
                    assetNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    assetName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    serialNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    brand: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    model: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

    }

}

module.exports = new AssetRepository();