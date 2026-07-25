const BaseController = require("../../core/controller/BaseController");
const accountService = require("./account.service");

class AccountController extends BaseController {

    constructor() {

        super(accountService);

        this.findByAccountNumber = this.findByAccountNumber.bind(this);
        this.findByAccountName = this.findByAccountName.bind(this);
        this.findByGST = this.findByGST.bind(this);
        this.findByOwner = this.findByOwner.bind(this);
        this.findByCompany = this.findByCompany.bind(this);
        this.findByBranch = this.findByBranch.bind(this);

        this.activeAccounts = this.activeAccounts.bind(this);
        this.blockedAccounts = this.blockedAccounts.bind(this);
        this.outstandingAccounts = this.outstandingAccounts.bind(this);
        this.creditLimitExceeded = this.creditLimitExceeded.bind(this);

        this.search = this.search.bind(this);
        this.statistics = this.statistics.bind(this);

        this.assignOwner = this.assignOwner.bind(this);

        this.activate = this.activate.bind(this);
        this.deactivate = this.deactivate.bind(this);
        this.block = this.block.bind(this);

        this.updateCreditLimit = this.updateCreditLimit.bind(this);
        this.updateOutstanding = this.updateOutstanding.bind(this);
        this.updateTotalSales = this.updateTotalSales.bind(this);

        this.updateZohoAccountId = this.updateZohoAccountId.bind(this);
        this.updateShopifyCompanyId = this.updateShopifyCompanyId.bind(this);

    }

    async findByAccountNumber(req, res, next) {

        try {

            const data = await accountService.findByAccountNumber(
                req.params.accountNumber
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByAccountName(req, res, next) {

        try {

            const data = await accountService.findByAccountName(
                req.params.accountName
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByGST(req, res, next) {

        try {

            const data = await accountService.findByGST(
                req.params.gstNumber
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByOwner(req, res, next) {

        try {

            const data = await accountService.findByOwner(
                req.params.ownerId
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByCompany(req, res, next) {

        try {

            const data = await accountService.findByCompany(
                req.params.companyId
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByBranch(req, res, next) {

        try {

            const data = await accountService.findByBranch(
                req.params.branchId
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async activeAccounts(req, res, next) {

        try {

            const data = await accountService.activeAccounts();

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async blockedAccounts(req, res, next) {

        try {

            const data = await accountService.blockedAccounts();

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async outstandingAccounts(req, res, next) {

        try {

            const data = await accountService.outstandingAccounts();

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async creditLimitExceeded(req, res, next) {

        try {

            const data = await accountService.creditLimitExceeded();

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async search(req, res, next) {

        try {

            const keyword = req.query.keyword || "";

            const data = await accountService.search(keyword);

            res.json({
                success: true,
                count: data.length,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async statistics(req, res, next) {

        try {

            const data = await accountService.statistics();

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async assignOwner(req, res, next) {

        try {

            const data = await accountService.assignOwner(
                req.params.id,
                req.body.owner
            );

            res.json({
                success: true,
                message: "Account owner assigned successfully.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async activate(req, res, next) {

        try {

            const data = await accountService.activate(req.params.id);

            res.json({
                success: true,
                message: "Account activated.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async deactivate(req, res, next) {

        try {

            const data = await accountService.deactivate(req.params.id);

            res.json({
                success: true,
                message: "Account deactivated.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async block(req, res, next) {

        try {

            const data = await accountService.block(req.params.id);

            res.json({
                success: true,
                message: "Account blocked.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async updateCreditLimit(req, res, next) {

        try {

            const data = await accountService.updateCreditLimit(
                req.params.id,
                req.body.creditLimit
            );

            res.json({
                success: true,
                message: "Credit limit updated.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async updateOutstanding(req, res, next) {

        try {

            const data = await accountService.updateOutstanding(
                req.params.id,
                req.body.outstandingAmount
            );

            res.json({
                success: true,
                message: "Outstanding amount updated.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async updateTotalSales(req, res, next) {

        try {

            const data = await accountService.updateTotalSales(
                req.params.id,
                req.body.totalSales
            );

            res.json({
                success: true,
                message: "Total sales updated.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async updateZohoAccountId(req, res, next) {

        try {

            const data = await accountService.updateZohoAccountId(
                req.params.id,
                req.body.zohoAccountId
            );

            res.json({
                success: true,
                message: "Zoho Account ID updated.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async updateShopifyCompanyId(req, res, next) {

        try {

            const data = await accountService.updateShopifyCompanyId(
                req.params.id,
                req.body.shopifyCompanyId
            );

            res.json({
                success: true,
                message: "Shopify Company ID updated.",
                data
            });

        } catch (err) {

            next(err);

        }

    }

}

module.exports = new AccountController();