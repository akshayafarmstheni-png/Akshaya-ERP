const BaseService = require("../../core/service/BaseService");
const accountRepository = require("./account.repository");

class AccountService extends BaseService {

    constructor() {
        super(accountRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Find Methods
    |--------------------------------------------------------------------------
    */

    async findByAccountNumber(accountNumber) {
        return await accountRepository.findByAccountNumber(accountNumber);
    }

    async findByAccountName(accountName) {
        return await accountRepository.findByAccountName(accountName);
    }

    async findByGST(gstNumber) {
        return await accountRepository.findByGST(gstNumber);
    }

    async findByOwner(ownerId) {
        return await accountRepository.findByOwner(ownerId);
    }

    async findByCompany(companyId) {
        return await accountRepository.findByCompany(companyId);
    }

    async findByBranch(branchId) {
        return await accountRepository.findByBranch(branchId);
    }

    async activeAccounts() {
        return await accountRepository.activeAccounts();
    }

    async blockedAccounts() {
        return await accountRepository.blockedAccounts();
    }

    async outstandingAccounts() {
        return await accountRepository.outstandingAccounts();
    }

    async creditLimitExceeded() {
        return await accountRepository.creditLimitExceeded();
    }

    async findByZohoAccountId(zohoAccountId) {
        return await accountRepository.findByZohoAccountId(
            zohoAccountId
        );
    }

    async findByShopifyCompanyId(shopifyCompanyId) {
        return await accountRepository.findByShopifyCompanyId(
            shopifyCompanyId
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {
        return await accountRepository.search(keyword);
    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {
        return await accountRepository.statistics();
    }

    /*
    |--------------------------------------------------------------------------
    | Owner Assignment
    |--------------------------------------------------------------------------
    */

    async assignOwner(accountId, ownerId) {

        return await this.repository.update(accountId, {

            owner: ownerId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Status Management
    |--------------------------------------------------------------------------
    */

    async activate(accountId) {

        return await this.repository.update(accountId, {

            accountStatus: "ACTIVE",

            updatedAt: new Date()

        });

    }

    async deactivate(accountId) {

        return await this.repository.update(accountId, {

            accountStatus: "INACTIVE",

            updatedAt: new Date()

        });

    }

    async block(accountId) {

        return await this.repository.update(accountId, {

            accountStatus: "BLOCKED",

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Financial Updates
    |--------------------------------------------------------------------------
    */

    async updateCreditLimit(accountId, creditLimit) {

        return await this.repository.update(accountId, {

            creditLimit,

            updatedAt: new Date()

        });

    }

    async updateOutstanding(accountId, outstandingAmount) {

        return await this.repository.update(accountId, {

            outstandingAmount,

            updatedAt: new Date()

        });

    }

    async updateTotalSales(accountId, totalSales) {

        return await this.repository.update(accountId, {

            totalSales,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Integration
    |--------------------------------------------------------------------------
    */

    async updateZohoAccountId(accountId, zohoAccountId) {

        return await this.repository.update(accountId, {

            zohoAccountId,

            updatedAt: new Date()

        });

    }

    async updateShopifyCompanyId(accountId, shopifyCompanyId) {

        return await this.repository.update(accountId, {

            shopifyCompanyId,

            updatedAt: new Date()

        });

    }

}

module.exports = new AccountService();