const BaseRepository = require("../../core/repository/BaseRepository");
const Delivery = require("./delivery.model");

class DeliveryRepository extends BaseRepository {

    constructor() {
        super(Delivery);
    }

    /*
    |--------------------------------------------------------------------------
    | Delivery Number
    |--------------------------------------------------------------------------
    */

    async findByDeliveryNumber(deliveryNumber) {

        return await this.model
            .findOne({
                deliveryNumber,
                isDeleted: false
            })
            .populate("customer")
            .populate("deliveryBoy")
            .populate("salesOrder")
            .populate("invoice");

    }

    /*
    |--------------------------------------------------------------------------
    | Sales Order
    |--------------------------------------------------------------------------
    */

    async findBySalesOrder(salesOrderId) {

        return await this.model
            .findOne({
                salesOrder: salesOrderId,
                isDeleted: false
            })
            .populate("customer")
            .populate("deliveryBoy");

    }

    /*
    |--------------------------------------------------------------------------
    | Customer Deliveries
    |--------------------------------------------------------------------------
    */

    async findByCustomer(customerId) {

        return await this.model
            .find({
                customer: customerId,
                isDeleted: false
            })
            .sort({
                deliveryDate: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Delivery Boy
    |--------------------------------------------------------------------------
    */

    async findByDeliveryBoy(employeeId) {

        return await this.model
            .find({
                deliveryBoy: employeeId,
                isDeleted: false
            })
            .sort({
                deliveryDate: -1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Today's Deliveries
    |--------------------------------------------------------------------------
    */

    async todaysDeliveries() {

        const start = new Date();
        start.setHours(0,0,0,0);

        const end = new Date();
        end.setHours(23,59,59,999);

        return await this.model.find({

            deliveryDate: {

                $gte: start,

                $lte: end

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Pending
    |--------------------------------------------------------------------------
    */

    async pendingDeliveries() {

        return await this.model.find({

            status: "PENDING",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Assigned
    |--------------------------------------------------------------------------
    */

    async assignedDeliveries() {

        return await this.model.find({

            status: "ASSIGNED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Out For Delivery
    |--------------------------------------------------------------------------
    */

    async outForDelivery() {

        return await this.model.find({

            status: "OUT_FOR_DELIVERY",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Delivered
    |--------------------------------------------------------------------------
    */

    async delivered() {

        return await this.model.find({

            status: "DELIVERED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Failed
    |--------------------------------------------------------------------------
    */

    async failed() {

        return await this.model.find({

            status: "FAILED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Route
    |--------------------------------------------------------------------------
    */

    async findByRoute(routeName) {

        return await this.model.find({

            routeName,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total =
            await this.model.countDocuments({
                isDeleted: false
            });

        const pending =
            await this.model.countDocuments({
                status: "PENDING",
                isDeleted: false
            });

        const assigned =
            await this.model.countDocuments({
                status: "ASSIGNED",
                isDeleted: false
            });

        const outForDelivery =
            await this.model.countDocuments({
                status: "OUT_FOR_DELIVERY",
                isDeleted: false
            });

        const delivered =
            await this.model.countDocuments({
                status: "DELIVERED",
                isDeleted: false
            });

        const failed =
            await this.model.countDocuments({
                status: "FAILED",
                isDeleted: false
            });

        return {

            total,

            pending,

            assigned,

            outForDelivery,

            delivered,

            failed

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

                    deliveryNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    vehicleNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    routeName: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    contactPerson: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    mobile: {

                        $regex: keyword,

                        $options: "i"

                    }

                }

            ]

        });

    }

}

module.exports = new DeliveryRepository();