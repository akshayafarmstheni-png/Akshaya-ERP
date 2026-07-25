const BaseRepository = require("../../core/repository/BaseRepository");
const Account = require("./account.model");

class AccountRepository extends BaseRepository {

    constructor() {
        super(Account);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Account Number
    |--------------------------------------------------------------------------
    */

    async findByAccountNumber(accountNumber) {

        return await this.model
            .findOne({
                accountNumber,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("owner");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Account Name
    |--------------------------------------------------------------------------
    */

    async findByAccountName(accountName) {

        return await this.model.findOne({

            accountName: new RegExp(`^${accountName}$`, "i"),

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By GST Number
    |--------------------------------------------------------------------------
    */

    async findByGST(gstNumber) {

        return await this.model.findOne({

            gstNumber,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Owner
    |--------------------------------------------------------------------------
    */

    async findByOwner(ownerId) {

        return await this.model.find({

            owner: ownerId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Company
    |--------------------------------------------------------------------------
    */

    async findByCompany(companyId) {

        return await this.model.find({

            company: companyId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Branch
    |--------------------------------------------------------------------------
    */

    async findByBranch(branchId) {

        return await this.model.find({

            branch: branchId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Active Accounts
    |--------------------------------------------------------------------------
    */

    async activeAccounts() {

        return await this.model.find({

            accountStatus: "ACTIVE",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Blocked Accounts
    |--------------------------------------------------------------------------
    */

    async blockedAccounts() {

        return await this.model.find({

            accountStatus: "BLOCKED",

            isDeleted: false

        });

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
                    accountNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    accountName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    email: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    mobile: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    phone: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    gstNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total = await this.model.countDocuments({

            isDeleted: false

        });

        const active = await this.model.countDocuments({

            accountStatus: "ACTIVE",

            isDeleted: false

        });

        const inactive = await this.model.countDocuments({

            accountStatus: "INACTIVE",

            isDeleted: false

        });

        const blocked = await this.model.countDocuments({

            accountStatus: "BLOCKED",

            isDeleted: false

        });

        return {

            total,

            active,

            inactive,

            blocked

        };

    }

    /*
    |--------------------------------------------------------------------------
    | Outstanding Report
    |--------------------------------------------------------------------------
    */

    async outstandingAccounts() {

        return await this.model.find({

            outstandingAmount: {

                $gt: 0

            },

            isDeleted: false

        }).sort({

            outstandingAmount: -1

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Credit Limit Report
    |--------------------------------------------------------------------------
    */

    async creditLimitExceeded() {

        return await this.model.find({

            $expr: {

                $gt: [

                    "$outstandingAmount",

                    "$creditLimit"

                ]

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho Lookup
    |--------------------------------------------------------------------------
    */

    async findByZohoAccountId(zohoAccountId) {

        return await this.model.findOne({

            zohoAccountId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Shopify Lookup
    |--------------------------------------------------------------------------
    */

    async findByShopifyCompanyId(shopifyCompanyId) {

        return await this.model.findOne({

            shopifyCompanyId,

            isDeleted: false

        });

    }

}

module.exports = new AccountRepository();