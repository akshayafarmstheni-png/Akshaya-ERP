const BaseService = require("../../core/service/BaseService");
const contactRepository = require("./contact.repository");

class ContactService extends BaseService {

    constructor() {
        super(contactRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Find Methods
    |--------------------------------------------------------------------------
    */

    async findByContactNumber(contactNumber) {
        return await contactRepository.findByContactNumber(contactNumber);
    }

    async findByMobile(mobile) {
        return await contactRepository.findByMobile(mobile);
    }

    async findByEmail(email) {
        return await contactRepository.findByEmail(email);
    }

    async findByCompany(companyId) {
        return await contactRepository.findByCompany(companyId);
    }

    async findByBranch(branchId) {
        return await contactRepository.findByBranch(branchId);
    }

    async findByOwner(ownerId) {
        return await contactRepository.findByOwner(ownerId);
    }

    async findByAccount(accountId) {
        return await contactRepository.findByAccount(accountId);
    }

    async findByZohoContactId(zohoContactId) {
        return await contactRepository.findByZohoContactId(
            zohoContactId
        );
    }

    async findByShopifyCustomerId(shopifyCustomerId) {
        return await contactRepository.findByShopifyCustomerId(
            shopifyCustomerId
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {
        return await contactRepository.search(keyword);
    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {
        return await contactRepository.statistics();
    }

    async birthdayList(startDate, endDate) {
        return await contactRepository.birthdayList(
            startDate,
            endDate
        );
    }

    async anniversaryList(startDate, endDate) {
        return await contactRepository.anniversaryList(
            startDate,
            endDate
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Assign Contact
    |--------------------------------------------------------------------------
    */

    async assignOwner(contactId, ownerId) {

        return await this.repository.update(contactId, {

            owner: ownerId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Activate Customer
    |--------------------------------------------------------------------------
    */

    async activate(contactId) {

        return await this.repository.update(contactId, {

            customerStatus: "ACTIVE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Deactivate Customer
    |--------------------------------------------------------------------------
    */

    async deactivate(contactId) {

        return await this.repository.update(contactId, {

            customerStatus: "INACTIVE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Block Customer
    |--------------------------------------------------------------------------
    */

    async block(contactId) {

        return await this.repository.update(contactId, {

            customerStatus: "BLOCKED"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Credit Limit
    |--------------------------------------------------------------------------
    */

    async updateCreditLimit(contactId, creditLimit) {

        return await this.repository.update(contactId, {

            creditLimit,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Outstanding Amount
    |--------------------------------------------------------------------------
    */

    async updateOutstanding(contactId, amount) {

        return await this.repository.update(contactId, {

            outstandingAmount: amount,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Total Sales
    |--------------------------------------------------------------------------
    */

    async updateTotalSales(contactId, totalSales) {

        return await this.repository.update(contactId, {

            totalSales,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Link Account
    |--------------------------------------------------------------------------
    */

    async assignAccount(contactId, accountId) {

        return await this.repository.update(contactId, {

            account: accountId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho CRM
    |--------------------------------------------------------------------------
    */

    async updateZohoContactId(contactId, zohoContactId) {

        return await this.repository.update(contactId, {

            zohoContactId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Shopify
    |--------------------------------------------------------------------------
    */

    async updateShopifyCustomerId(contactId, shopifyCustomerId) {

        return await this.repository.update(contactId, {

            shopifyCustomerId,

            updatedAt: new Date()

        });

    }

}

module.exports = new ContactService();