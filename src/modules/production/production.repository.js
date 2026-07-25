const BaseRepository = require("../../core/repository/BaseRepository");
const Production = require("./production.model");

class ProductionRepository extends BaseRepository {

    constructor() {
        super(Production);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByProductionNumber(productionNumber) {

        return await this.model
            .findOne({
                productionNumber,
                isDeleted: false
            })
            .populate("finishedProduct billOfMaterial company branch");

    }

    async findByBatchNumber(batchNumber) {

        return await this.model
            .findOne({
                batchNumber,
                isDeleted: false
            })
            .populate("finishedProduct rawMaterials.product");

    }

    async findByProduct(productId) {

        return await this.model
            .find({
                finishedProduct: productId,
                isDeleted: false
            })
            .sort({
                createdAt: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Production Register
    |--------------------------------------------------------------------------
    */

    async productionRegister(startDate, endDate) {

        return await this.model
            .find({

                createdAt: {

                    $gte: startDate,

                    $lte: endDate

                },

                isDeleted: false

            })
            .populate("finishedProduct")
            .sort({
                createdAt: -1
            });

    }

    async dailyProduction(date) {

        const start = new Date(date);

        start.setHours(0,0,0,0);

        const end = new Date(date);

        end.setHours(23,59,59,999);

        return await this.productionRegister(start, end);

    }

    /*
    |--------------------------------------------------------------------------
    | Batch Traceability
    |--------------------------------------------------------------------------
    */

    async batchTraceability(batchNumber) {

        return await this.model
            .findOne({
                batchNumber,
                isDeleted: false
            })
            .populate("finishedProduct")
            .populate("rawMaterials.product");

    }

    /*
    |--------------------------------------------------------------------------
    | Material Consumption
    |--------------------------------------------------------------------------
    */

    async materialConsumption(startDate, endDate) {

        return await this.model.find({

            createdAt: {

                $gte: startDate,

                $lte: endDate

            },

            isDeleted: false

        }).select(
            "batchNumber productionNumber rawMaterials"
        );

    }

    /*
    |--------------------------------------------------------------------------
    | Wastage Report
    |--------------------------------------------------------------------------
    */

    async wastageReport(startDate, endDate) {

        return await this.model.find({

            createdAt: {

                $gte: startDate,

                $lte: endDate

            },

            wastageQuantity: {

                $gt: 0

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | QC
    |--------------------------------------------------------------------------
    */

    async qcPending() {

        return await this.model.find({

            qcStatus: "PENDING",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Production Cost
    |--------------------------------------------------------------------------
    */

    async productionCostSummary(startDate, endDate) {

        return await this.model.aggregate([

            {

                $match: {

                    createdAt: {

                        $gte: startDate,

                        $lte: endDate

                    },

                    isDeleted: false

                }

            },

            {

                $group: {

                    _id: "$productionType",

                    totalProduced: {

                        $sum: "$actualQuantity"

                    },

                    totalWastage: {

                        $sum: "$wastageQuantity"

                    }

                }

            }

        ]);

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

        const planned = await this.model.countDocuments({
            productionStatus: "PLANNED",
            isDeleted: false
        });

        const progress = await this.model.countDocuments({
            productionStatus: "IN_PROGRESS",
            isDeleted: false
        });

        const completed = await this.model.countDocuments({
            productionStatus: "COMPLETED",
            isDeleted: false
        });

        const qcPending = await this.model.countDocuments({
            qcStatus: "PENDING",
            isDeleted: false
        });

        return {

            total,

            planned,

            progress,

            completed,

            qcPending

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

                    productionNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    batchNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    productionType: {

                        $regex: keyword,

                        $options: "i"

                    }

                }

            ]

        });

    }

}

module.exports = new ProductionRepository();