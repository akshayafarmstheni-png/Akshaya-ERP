const BaseController = require("../../core/controller/BaseController");
const contactService = require("./contact.service");

class ContactController extends BaseController {

    constructor() {

        super(contactService);

        this.findByContactNumber = this.findByContactNumber.bind(this);
        this.findByMobile = this.findByMobile.bind(this);
        this.findByEmail = this.findByEmail.bind(this);
        this.findByCompany = this.findByCompany.bind(this);
        this.findByBranch = this.findByBranch.bind(this);
        this.findByOwner = this.findByOwner.bind(this);
        this.findByAccount = this.findByAccount.bind(this);

        this.search = this.search.bind(this);

        this.statistics = this.statistics.bind(this);

        this.birthdayList = this.birthdayList.bind(this);
        this.anniversaryList = this.anniversaryList.bind(this);

        this.assignOwner = this.assignOwner.bind(this);

        this.activate = this.activate.bind(this);
        this.deactivate = this.deactivate.bind(this);
        this.block = this.block.bind(this);

        this.updateCreditLimit = this.updateCreditLimit.bind(this);
        this.updateOutstanding = this.updateOutstanding.bind(this);
        this.updateTotalSales = this.updateTotalSales.bind(this);

        this.assignAccount = this.assignAccount.bind(this);

        this.updateZohoContactId = this.updateZohoContactId.bind(this);
        this.updateShopifyCustomerId = this.updateShopifyCustomerId.bind(this);

    }

    async findByContactNumber(req, res, next) {

        try {

            const data = await contactService.findByContactNumber(
                req.params.contactNumber
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByMobile(req, res, next) {

        try {

            const data = await contactService.findByMobile(
                req.params.mobile
            );

            res.json({
                success: true,
                data
            });

        } catch (err) {

            next(err);

        }

    }

    async findByEmail(req, res, next) {

        try {

            const data = await contactService.findByEmail(
                req.params.email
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

            const data = await contactService.findByCompany(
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

            const data = await contactService.findByBranch(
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

    async findByOwner(req, res, next) {

        try {

            const data = await contactService.findByOwner(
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

    async findByAccount(req, res, next) {

        try {

            const data = await contactService.findByAccount(
                req.params.accountId
            );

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

            const data = await contactService.search(keyword);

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

            const data = await contactService.statistics();

            res.json({

                success: true,

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async birthdayList(req, res, next) {

        try {

            const data = await contactService.birthdayList(

                req.query.start,

                req.query.end

            );

            res.json({

                success: true,

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async anniversaryList(req, res, next) {

        try {

            const data = await contactService.anniversaryList(

                req.query.start,

                req.query.end

            );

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

            const data = await contactService.assignOwner(

                req.params.id,

                req.body.owner

            );

            res.json({

                success: true,

                message: "Owner assigned successfully.",

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async activate(req, res, next) {

        try {

            const data = await contactService.activate(req.params.id);

            res.json({

                success: true,

                message: "Customer activated.",

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async deactivate(req, res, next) {

        try {

            const data = await contactService.deactivate(req.params.id);

            res.json({

                success: true,

                message: "Customer deactivated.",

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async block(req, res, next) {

        try {

            const data = await contactService.block(req.params.id);

            res.json({

                success: true,

                message: "Customer blocked.",

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async updateCreditLimit(req, res, next) {

        try {

            const data = await contactService.updateCreditLimit(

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

            const data = await contactService.updateOutstanding(

                req.params.id,

                req.body.outstandingAmount

            );

            res.json({

                success: true,

                message: "Outstanding updated.",

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async updateTotalSales(req, res, next) {

        try {

            const data = await contactService.updateTotalSales(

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

    async assignAccount(req, res, next) {

        try {

            const data = await contactService.assignAccount(

                req.params.id,

                req.body.account

            );

            res.json({

                success: true,

                message: "Account linked successfully.",

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async updateZohoContactId(req, res, next) {

        try {

            const data = await contactService.updateZohoContactId(

                req.params.id,

                req.body.zohoContactId

            );

            res.json({

                success: true,

                message: "Zoho Contact ID updated.",

                data

            });

        } catch (err) {

            next(err);

        }

    }

    async updateShopifyCustomerId(req, res, next) {

        try {

            const data = await contactService.updateShopifyCustomerId(

                req.params.id,

                req.body.shopifyCustomerId

            );

            res.json({

                success: true,

                message: "Shopify Customer ID updated.",

                data

            });

        } catch (err) {

            next(err);

        }

    }

}

module.exports = new ContactController();