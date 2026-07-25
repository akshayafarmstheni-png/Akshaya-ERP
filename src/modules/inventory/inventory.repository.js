const BaseRepository = require("../../core/repository/BaseRepository");
const Inventory = require("./inventory.model");

class InventoryRepository extends BaseRepository {

    constructor() {
        super(Inventory);
    }

    /*
    |--------------------------------------------------------------------------
    | Product Stock
    |--------------------------------------------------------------------------
    */

    async findByProduct(productId) {

        return await this.model
            .findOne({
                product: productId,
                isDeleted: false
            })
            .populate("product")
            .populate("warehouse")
            .populate("branch");

    }

    /*
    |--------------------------------------------------------------------------
    | Warehouse Stock
    |--------------------------------------------------------------------------
    */

    async findByWarehouse(warehouseId) {

        return await this.model
            .find({
                warehouse: warehouseId,
                isDeleted: false
            })
            .populate("product")
            .sort({
                availableStock: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Batch Number
    |--------------------------------------------------------------------------
    */

    async findByBatch(batchNumber) {

        return await this.model.find({

            batchNumber,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Lot Number
    |--------------------------------------------------------------------------
    */

    async findByLot(lotNumber) {

        return await this.model.find({

            lotNumber,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Low Stock
    |--------------------------------------------------------------------------
    */

    async lowStock() {

        return await this.model.find({

            $expr: {

                $lte: [
                    "$availableStock",
                    "$minimumStock"
                ]

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Out Of Stock
    |--------------------------------------------------------------------------
    */

    async outOfStock() {

        return await this.model.find({

            availableStock: 0,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Expiring Products
    |--------------------------------------------------------------------------
    */

    async expiringProducts(days = 30) {

        const today = new Date();

        const expiry = new Date();

        expiry.setDate(today.getDate() + days);

        return await this.model.find({

            expiryDate: {

                $gte: today,

                $lte: expiry

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Stock Valuation
    |--------------------------------------------------------------------------
    */

    async stockValuation() {

        const result = await this.model.aggregate([

            {

                $match: {

                    isDeleted: false

                }

            },

            {

                $group: {

                    _id: null,

                    totalInventoryValue: {

                        $sum: "$inventoryValue"

                    }

                }

            }

        ]);

        return result.length
            ? result[0].totalInventoryValue
            : 0;

    }

    /*
    |--------------------------------------------------------------------------
    | Stock Ledger
    |--------------------------------------------------------------------------
    */

    async stockLedger(productId) {

        const inventory = await this.model.findOne({

            product: productId,

            isDeleted: false

        });

        return inventory
            ? inventory.transactions
            : [];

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

                }

            ]

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const totalProducts =
            await this.model.countDocuments({
                isDeleted: false
            });

        const lowStock =
            await this.model.countDocuments({

                $expr: {

                    $lte: [
                        "$availableStock",
                        "$minimumStock"
                    ]

                },

                isDeleted: false

            });

        const outOfStock =
            await this.model.countDocuments({

                availableStock: 0,

                isDeleted: false

            });

        const inventoryValue =
            await this.stockValuation();

        return {

            totalProducts,

            lowStock,

            outOfStock,

            inventoryValue

        };

    }

}

module.exports = new InventoryRepository();