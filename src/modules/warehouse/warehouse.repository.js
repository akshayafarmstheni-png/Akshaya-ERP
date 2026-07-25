const BaseRepository = require("../../core/repository/BaseRepository");
const Warehouse = require("./warehouse.model");

class WarehouseRepository extends BaseRepository {

    constructor() {
        super(Warehouse);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Warehouse Code
    |--------------------------------------------------------------------------
    */

    async findByWarehouseCode(warehouseCode) {

        return await this.model.findOne({

            warehouseCode,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Warehouse Name
    |--------------------------------------------------------------------------
    */

    async findByWarehouseName(warehouseName) {

        return await this.model.findOne({

            warehouseName,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Branch
    |--------------------------------------------------------------------------
    */

    async findByBranch(branchId) {

        return await this.model
            .find({

                branch: branchId,

                isDeleted: false

            })
            .sort({
                warehouseName: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Active Warehouses
    |--------------------------------------------------------------------------
    */

    async activeWarehouses() {

        return await this.model.find({

            status: "ACTIVE",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Temperature Controlled Warehouses
    |--------------------------------------------------------------------------
    */

    async temperatureControlled() {

        return await this.model.find({

            temperatureControlled: true,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Capacity Utilization
    |--------------------------------------------------------------------------
    */

    async capacityReport() {

        return await this.model.aggregate([

            {

                $match: {

                    isDeleted: false

                }

            },

            {

                $project: {

                    warehouseCode: 1,

                    warehouseName: 1,

                    totalCapacity: 1,

                    utilizedCapacity: 1,

                    availableCapacity: 1,

                    utilizationPercentage: {

                        $cond: [

                            {

                                $gt: [

                                    "$totalCapacity",

                                    0

                                ]

                            },

                            {

                                $multiply: [

                                    {

                                        $divide: [

                                            "$utilizedCapacity",

                                            "$totalCapacity"

                                        ]

                                    },

                                    100

                                ]

                            },

                            0

                        ]

                    }

                }

            }

        ]);

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const totalWarehouses =
            await this.model.countDocuments({

                isDeleted: false

            });

        const activeWarehouses =
            await this.model.countDocuments({

                status: "ACTIVE",

                isDeleted: false

            });

        const maintenanceWarehouses =
            await this.model.countDocuments({

                status: "UNDER_MAINTENANCE",

                isDeleted: false

            });

        const temperatureControlled =
            await this.model.countDocuments({

                temperatureControlled: true,

                isDeleted: false

            });

        return {

            totalWarehouses,

            activeWarehouses,

            maintenanceWarehouses,

            temperatureControlled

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

                    warehouseCode: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    warehouseName: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    city: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    district: {

                        $regex: keyword,

                        $options: "i"

                    }

                }

            ]

        });

    }

}

module.exports = new WarehouseRepository();