const BaseRepository = require("../../core/repository/BaseRepository");
const MRP = require("./mrp.model");

class MRPRepository extends BaseRepository {

    constructor() {
        super(MRP);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByMRPNumber(mrpNumber) {

        return await this.model
            .findOne({
                mrpNumber,
                isDeleted: false
            })
            .populate("production bom finishedProduct")
            .populate("materials.product");

    }

    async findByProduction(productionId) {

        return await this.model
            .findOne({
                production: productionId,
                isDeleted: false
            })
            .populate("production bom finishedProduct")
            .populate("materials.product");

    }

    async findByFinishedProduct(productId) {

        return await this.model
            .find({
                finishedProduct: productId,
                isDeleted: false
            })
            .populate("production bom")
            .sort({
                createdAt: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Register
    |--------------------------------------------------------------------------
    */

    async mrpRegister(startDate, endDate) {

        return await this.model
            .find({

                calculationDate: {

                    $gte: startDate,

                    $lte: endDate

                },

                isDeleted: false

            })
            .populate("production finishedProduct")
            .sort({
                calculationDate: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Shortage Report
    |--------------------------------------------------------------------------
    */

    async shortageReport() {

        return await this.model.find({

            "materials.shortageQuantity": {

                $gt: 0

            },

            isDeleted: false

        })
        .populate("finishedProduct")
        .populate("materials.product");

    }

    /*
    |--------------------------------------------------------------------------
    | Purchase Requirement
    |--------------------------------------------------------------------------
    */

    async purchaseRequirementReport() {

        return await this.model.find({

            "materials.purchaseRequired": true,

            isDeleted: false

        })
        .populate("materials.product")
        .populate("finishedProduct");

    }

    /*
    |--------------------------------------------------------------------------
    | Material Reservation
    |--------------------------------------------------------------------------
    */

    async reservedMaterials() {

        return await this.model.find({

            status: "RESERVED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Inventory Allocation
    |--------------------------------------------------------------------------
    */

    async inventoryAllocation() {

        return await this.model.find({

            status: {

                $in: [

                    "CALCULATED",

                    "RESERVED"

                ]

            },

            isDeleted: false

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

        const planned = await this.model.countDocuments({

            status: "PLANNED",

            isDeleted: false

        });

        const calculated = await this.model.countDocuments({

            status: "CALCULATED",

            isDeleted: false

        });

        const reserved = await this.model.countDocuments({

            status: "RESERVED",

            isDeleted: false

        });

        const purchaseRequests = await this.model.countDocuments({

            status: "PURCHASE_REQUEST_CREATED",

            isDeleted: false

        });

        const completed = await this.model.countDocuments({

            status: "COMPLETED",

            isDeleted: false

        });

        return {

            total,

            planned,

            calculated,

            reserved,

            purchaseRequests,

            completed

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

                    mrpNumber: {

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

module.exports = new MRPRepository();