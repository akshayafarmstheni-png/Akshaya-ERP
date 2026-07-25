const BaseRepository = require("../../core/repository/BaseRepository");
const Batch = require("./batch.model");

class BatchRepository extends BaseRepository {

    constructor() {
        super(Batch);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByBatchNumber(batchNumber) {

        return await this.model
            .findOne({
                batchNumber,
                isDeleted: false
            })
            .populate("product warehouse production");

    }

    async findByLotNumber(lotNumber) {

        return await this.model
            .findOne({
                lotNumber,
                isDeleted: false
            })
            .populate("product warehouse production");

    }

    async findByProduct(productId) {

        return await this.model
            .find({
                product: productId,
                isDeleted: false
            })
            .sort({
                manufacturingDate: -1
            });

    }

    async findByWarehouse(warehouseId) {

        return await this.model
            .find({
                warehouse: warehouseId,
                isDeleted: false
            })
            .populate("product")
            .sort({
                manufacturingDate: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Available Batches
    |--------------------------------------------------------------------------
    */

    async availableBatches(productId) {

        return await this.model
            .find({

                product: productId,

                availableQuantity: {
                    $gt: 0
                },

                status: {
                    $nin: [
                        "EXPIRED",
                        "RECALLED",
                        "BLOCKED"
                    ]
                },

                isDeleted: false

            })
            .sort({
                manufacturingDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | FIFO
    |--------------------------------------------------------------------------
    */

    async fifoBatches(productId) {

        return await this.model
            .find({

                product: productId,

                availableQuantity: {
                    $gt: 0
                },

                status: "AVAILABLE",

                isDeleted: false

            })
            .sort({
                manufacturingDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | FEFO
    |--------------------------------------------------------------------------
    */

    async fefoBatches(productId) {

        return await this.model
            .find({

                product: productId,

                availableQuantity: {
                    $gt: 0
                },

                expiryDate: {
                    $ne: null
                },

                status: "AVAILABLE",

                isDeleted: false

            })
            .sort({
                expiryDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async expiredBatches() {

        return await this.model.find({

            expiryDate: {

                $lte: new Date()

            },

            isDeleted: false

        });

    }

    async recalledBatches() {

        return await this.model.find({

            status: "RECALLED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Traceability
    |--------------------------------------------------------------------------
    */

    async batchTraceability(batchNumber) {

        return await this.model
            .findOne({

                batchNumber,

                isDeleted: false

            })
            .populate("product")
            .populate("production")
            .populate("warehouse");

    }

    async productGenealogy(productId) {

        return await this.model
            .find({

                product: productId,

                isDeleted: false

            })
            .populate("production")
            .sort({
                manufacturingDate: -1
            });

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
            status: "AVAILABLE",
            isDeleted: false
        });

        const reserved = await this.model.countDocuments({
            status: "RESERVED",
            isDeleted: false
        });

        const expired = await this.model.countDocuments({
            status: "EXPIRED",
            isDeleted: false
        });

        const recalled = await this.model.countDocuments({
            status: "RECALLED",
            isDeleted: false
        });

        return {

            total,

            available,

            reserved,

            expired,

            recalled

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
                    batchNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    lotNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    status: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

    }

}

module.exports = new BatchRepository();