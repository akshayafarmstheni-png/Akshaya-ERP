const BaseRepository = require("../../core/repository/BaseRepository");
const Contact = require("./contact.model");

class ContactRepository extends BaseRepository {

    constructor() {
        super(Contact);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Contact Number
    |--------------------------------------------------------------------------
    */

    async findByContactNumber(contactNumber) {

        return await this.model
            .findOne({
                contactNumber,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("owner")
            .populate("account");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Mobile
    |--------------------------------------------------------------------------
    */

    async findByMobile(mobile) {

        return await this.model.findOne({

            mobile,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Email
    |--------------------------------------------------------------------------
    */

    async findByEmail(email) {

        return await this.model.findOne({

            email,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Company
    |--------------------------------------------------------------------------
    */

    async findByCompany(companyId) {

        return await this.model
            .find({
                company: companyId,
                isDeleted: false
            })
            .populate("branch owner account");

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
            .populate("owner account");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Owner
    |--------------------------------------------------------------------------
    */

    async findByOwner(ownerId) {

        return await this.model
            .find({
                owner: ownerId,
                isDeleted: false
            })
            .populate("account");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Account
    |--------------------------------------------------------------------------
    */

    async findByAccount(accountId) {

        return await this.model.find({

            account: accountId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Zoho Contact
    |--------------------------------------------------------------------------
    */

    async findByZohoContactId(zohoContactId) {

        return await this.model.findOne({

            zohoContactId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Shopify Customer
    |--------------------------------------------------------------------------
    */

    async findByShopifyCustomerId(shopifyCustomerId) {

        return await this.model.findOne({

            shopifyCustomerId,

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
                    contactNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    firstName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    lastName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    fullName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    companyName: {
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
                    email: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Birthdays
    |--------------------------------------------------------------------------
    */

    async birthdayList(startDate, endDate) {

        return await this.model.find({

            dateOfBirth: {

                $gte: startDate,

                $lte: endDate

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Anniversaries
    |--------------------------------------------------------------------------
    */

    async anniversaryList(startDate, endDate) {

        return await this.model.find({

            anniversaryDate: {

                $gte: startDate,

                $lte: endDate

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total = await this.model.countDocuments({

            isDeleted: false

        });

        const active = await this.model.countDocuments({

            customerStatus: "ACTIVE",

            isDeleted: false

        });

        const inactive = await this.model.countDocuments({

            customerStatus: "INACTIVE",

            isDeleted: false

        });

        const blocked = await this.model.countDocuments({

            customerStatus: "BLOCKED",

            isDeleted: false

        });

        return {

            total,

            active,

            inactive,

            blocked

        };

    }

}

module.exports = new ContactRepository();