const BaseRepository = require("../../core/repository/BaseRepository");
const Lead = require("./lead.model");

class LeadRepository extends BaseRepository {

    constructor() {
        super(Lead);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Lead Number
    |--------------------------------------------------------------------------
    */

    async findByLeadNumber(leadNumber) {

        return await this.model
            .findOne({
                leadNumber,
                isDeleted: false
            })
            .populate("company")
            .populate("branch")
            .populate("owner");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Zoho Lead ID
    |--------------------------------------------------------------------------
    */

    async findByZohoLeadId(zohoLeadId) {

        return await this.model.findOne({
            zohoLeadId,
            isDeleted: false
        });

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
            .populate("company branch owner");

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
            .populate("branch owner");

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
            .populate("owner");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Status
    |--------------------------------------------------------------------------
    */

    async findByStatus(status) {

        return await this.model.find({

            leadStatus: status,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Source
    |--------------------------------------------------------------------------
    */

    async findBySource(source) {

        return await this.model.find({

            leadSource: source,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Today's Followups
    |--------------------------------------------------------------------------
    */

    async todayFollowups() {

        const start = new Date();

        start.setHours(0,0,0,0);

        const end = new Date();

        end.setHours(23,59,59,999);

        return await this.model.find({

            nextFollowUp: {

                $gte: start,

                $lte: end

            },

            isDeleted:false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Upcoming Followups
    |--------------------------------------------------------------------------
    */

    async upcomingFollowups(days = 7) {

        const today = new Date();

        const future = new Date();

        future.setDate(today.getDate() + days);

        return await this.model.find({

            nextFollowUp: {

                $gte: today,

                $lte: future

            },

            isDeleted:false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {

        return await this.model.find({

            isDeleted:false,

            $or:[

                {
                    leadNumber:{
                        $regex:keyword,
                        $options:"i"
                    }
                },

                {
                    firstName:{
                        $regex:keyword,
                        $options:"i"
                    }
                },

                {
                    lastName:{
                        $regex:keyword,
                        $options:"i"
                    }
                },

                {
                    fullName:{
                        $regex:keyword,
                        $options:"i"
                    }
                },

                {
                    companyName:{
                        $regex:keyword,
                        $options:"i"
                    }
                },

                {
                    email:{
                        $regex:keyword,
                        $options:"i"
                    }
                },

                {
                    mobile:{
                        $regex:keyword,
                        $options:"i"
                    }
                }

            ]

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total = await this.model.countDocuments({

            isDeleted:false

        });

        const newLeads = await this.model.countDocuments({

            leadStatus:"NEW",

            isDeleted:false

        });

        const contacted = await this.model.countDocuments({

            leadStatus:"CONTACTED",

            isDeleted:false

        });

        const qualified = await this.model.countDocuments({

            leadStatus:"QUALIFIED",

            isDeleted:false

        });

        const won = await this.model.countDocuments({

            leadStatus:"WON",

            isDeleted:false

        });

        const lost = await this.model.countDocuments({

            leadStatus:"LOST",

            isDeleted:false

        });

        return {

            total,

            newLeads,

            contacted,

            qualified,

            won,

            lost

        };

    }

    /*
    |--------------------------------------------------------------------------
    | Converted Leads
    |--------------------------------------------------------------------------
    */

    async convertedLeads() {

        return await this.model.find({

            converted:true,

            isDeleted:false

        });

    }

}

module.exports = new LeadRepository();