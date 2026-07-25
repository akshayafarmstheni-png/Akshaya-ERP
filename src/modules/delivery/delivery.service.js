const BaseService = require("../../core/service/BaseService");
const deliveryRepository = require("./delivery.repository");

class DeliveryService extends BaseService {

    constructor() {
        super(deliveryRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByDeliveryNumber(deliveryNumber) {

        return await deliveryRepository.findByDeliveryNumber(
            deliveryNumber
        );

    }

    async findBySalesOrder(salesOrderId) {

        return await deliveryRepository.findBySalesOrder(
            salesOrderId
        );

    }

    async findByCustomer(customerId) {

        return await deliveryRepository.findByCustomer(
            customerId
        );

    }

    async findByDeliveryBoy(employeeId) {

        return await deliveryRepository.findByDeliveryBoy(
            employeeId
        );

    }

    async todaysDeliveries() {

        return await deliveryRepository.todaysDeliveries();

    }

    async pendingDeliveries() {

        return await deliveryRepository.pendingDeliveries();

    }

    async assignedDeliveries() {

        return await deliveryRepository.assignedDeliveries();

    }

    async outForDelivery() {

        return await deliveryRepository.outForDelivery();

    }

    async delivered() {

        return await deliveryRepository.delivered();

    }

    async failed() {

        return await deliveryRepository.failed();

    }

    async findByRoute(routeName) {

        return await deliveryRepository.findByRoute(routeName);

    }

    /*
    |--------------------------------------------------------------------------
    | Assign Delivery Boy
    |--------------------------------------------------------------------------
    */

    async assignDeliveryBoy(id, deliveryBoyId) {

        return await this.update(id, {

            deliveryBoy: deliveryBoyId,

            status: "ASSIGNED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dispatch Order
    |--------------------------------------------------------------------------
    */

    async dispatch(id) {

        return await this.update(id, {

            dispatchTime: new Date(),

            status: "PICKED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Start Delivery
    |--------------------------------------------------------------------------
    */

    async startDelivery(id) {

        return await this.update(id, {

            status: "OUT_FOR_DELIVERY"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Complete Delivery
    |--------------------------------------------------------------------------
    */

    async markDelivered(id, remarks = "") {

        return await this.update(id, {

            deliveredTime: new Date(),

            actualArrival: new Date(),

            customerRemarks: remarks,

            status: "DELIVERED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Failed Delivery
    |--------------------------------------------------------------------------
    */

    async markFailed(id, remarks = "") {

        return await this.update(id, {

            customerRemarks: remarks,

            status: "FAILED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Return To Warehouse
    |--------------------------------------------------------------------------
    */

    async returnToWarehouse(id, remarks = "") {

        return await this.update(id, {

            internalRemarks: remarks,

            status: "RETURNED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | OTP Verification
    |--------------------------------------------------------------------------
    */

    async verifyOTP(id) {

        return await this.update(id, {

            otpVerified: true

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Proof Of Delivery
    |--------------------------------------------------------------------------
    */

    async uploadProof(id, image, signature = "") {

        return await this.update(id, {

            deliveryProofImage: image,

            customerSignature: signature

        });

    }

    /*
    |--------------------------------------------------------------------------
    | GPS Update
    |--------------------------------------------------------------------------
    */

    async updateLocation(id, latitude, longitude) {

        return await this.update(id, {

            gpsLatitude: latitude,

            gpsLongitude: longitude

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Route Assignment
    |--------------------------------------------------------------------------
    */

    async assignRoute(id, routeName) {

        return await this.update(id, {

            routeName

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Notifications
    |--------------------------------------------------------------------------
    */

    async markWhatsappSent(id) {

        return await this.update(id, {

            whatsappNotificationSent: true

        });

    }

    async markSmsSent(id) {

        return await this.update(id, {

            smsNotificationSent: true

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await deliveryRepository.statistics();

    }

    async search(keyword) {

        return await deliveryRepository.search(keyword);

    }

}

module.exports = new DeliveryService();