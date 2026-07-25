const BaseRepository = require("../../core/repository/BaseRepository");
const BOM = require("./bom.model");

class BOMRepository extends BaseRepository {

    constructor() {
        super(BOM);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByBOMNumber(bomNumber) {

        return await this.model
            .findOne({
                bomNumber,
                isDeleted: false
            })
            .populate("finishedProduct")
            .populate("rawMaterials.product");

    }

    async findByFinishedProduct(productId) {

        return await this.model
            .find({
                finishedProduct: productId,
                isDeleted: false
            })
            .populate("finishedProduct")
            .populate("rawMaterials.product")
            .sort({
                version: -1
            });

    }

    async findActiveBOM(productId) {

        return await this.model
            .findOne({

                finishedProduct: productId,

                status: "ACTIVE",

                approvalStatus: "APPROVED",

                isDeleted: false

            })
            .populate("finishedProduct")
            .populate("rawMaterials.product");

    }

    async findByProductionType(productionType) {

        return await this.model
            .find({

                productionType,

                isDeleted: false

            })
            .populate("finishedProduct")
            .sort({
                bomName: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Register
    |--------------------------------------------------------------------------
    */

    async bomRegister() {

        return await this.model
            .find({
                isDeleted: false
            })
            .populate("finishedProduct")
            .sort({
                bomNumber: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Version History
    |--------------------------------------------------------------------------
    */

    async versionHistory(productId) {

        return await this.model
            .find({

                finishedProduct: productId,

                isDeleted: false

            })
            .sort({

                version: -1

            });

    }

    /*
    |--------------------------------------------------------------------------
    | Material Requirement
    |--------------------------------------------------------------------------
    */

    async materialRequirement(productId, quantity) {

        const bom = await this.findActiveBOM(productId);

        if (!bom) {

            throw new Error("Active BOM not found.");

        }

        return bom.rawMaterials.map(item => ({

            product: item.product,

            requiredQuantity:

                (item.quantity / bom.outputQuantity) * quantity,

            unit: item.unit,

            wastagePercentage: item.wastagePercentage

        }));

    }

    /*
    |--------------------------------------------------------------------------
    | Yield Analysis
    |--------------------------------------------------------------------------
    */

    async yieldAnalysis() {

        return await this.model.find({

            isDeleted: false

        }).select(

            "bomNumber bomName yieldPercentage outputQuantity outputUnit"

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

        const active = await this.model.countDocuments({
            status: "ACTIVE",
            isDeleted: false
        });

        const draft = await this.model.countDocuments({
            status: "DRAFT",
            isDeleted: false
        });

        const pendingApproval = await this.model.countDocuments({
            approvalStatus: "PENDING",
            isDeleted: false
        });

        return {

            total,

            active,

            draft,

            pendingApproval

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

                    bomNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    bomName: {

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

module.exports = new BOMRepository();