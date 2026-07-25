const BaseController = require("../../core/controller/BaseController");
const leadService = require("./lead.service");

class LeadController extends BaseController {

    constructor() {

        super(leadService);

        this.findByLeadNumber = this.findByLeadNumber.bind(this);
        this.findByZohoLeadId = this.findByZohoLeadId.bind(this);
        this.findByOwner = this.findByOwner.bind(this);
        this.findByCompany = this.findByCompany.bind(this);
        this.findByBranch = this.findByBranch.bind(this);
        this.findByStatus = this.findByStatus.bind(this);
        this.findBySource = this.findBySource.bind(this);

        this.search = this.search.bind(this);

        this.statistics = this.statistics.bind(this);

        this.todayFollowups = this.todayFollowups.bind(this);
        this.upcomingFollowups = this.upcomingFollowups.bind(this);

        this.assignLead = this.assignLead.bind(this);

        this.updateStatus = this.updateStatus.bind(this);

        this.scheduleFollowup = this.scheduleFollowup.bind(this);

        this.markContacted = this.markContacted.bind(this);

        this.convertLead = this.convertLead.bind(this);

        this.markLost = this.markLost.bind(this);

        this.markJunk = this.markJunk.bind(this);

        this.updateZohoLeadId = this.updateZohoLeadId.bind(this);

    }

    async findByLeadNumber(req,res,next){

        try{

            const data = await leadService.findByLeadNumber(
                req.params.leadNumber
            );

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async findByZohoLeadId(req,res,next){

        try{

            const data = await leadService.findByZohoLeadId(
                req.params.zohoLeadId
            );

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async findByOwner(req,res,next){

        try{

            const data = await leadService.findByOwner(
                req.params.ownerId
            );

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async findByCompany(req,res,next){

        try{

            const data = await leadService.findByCompany(
                req.params.companyId
            );

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async findByBranch(req,res,next){

        try{

            const data = await leadService.findByBranch(
                req.params.branchId
            );

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async findByStatus(req,res,next){

        try{

            const data = await leadService.findByStatus(
                req.params.status
            );

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async findBySource(req,res,next){

        try{

            const data = await leadService.findBySource(
                req.params.source
            );

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async search(req,res,next){

        try{

            const keyword = req.query.keyword || "";

            const data = await leadService.search(keyword);

            res.json({

                success:true,

                count:data.length,

                data

            });

        }catch(err){

            next(err);

        }

    }

    async statistics(req,res,next){

        try{

            const data = await leadService.statistics();

            res.json({

                success:true,

                data

            });

        }catch(err){

            next(err);

        }

    }

    async todayFollowups(req,res,next){

        try{

            const data = await leadService.todayFollowups();

            res.json({

                success:true,

                data

            });

        }catch(err){

            next(err);

        }

    }

    async upcomingFollowups(req,res,next){

        try{

            const days = req.query.days || 7;

            const data = await leadService.upcomingFollowups(days);

            res.json({

                success:true,

                data

            });

        }catch(err){

            next(err);

        }

    }

    async assignLead(req,res,next){

        try{

            const data = await leadService.assignLead(

                req.params.id,

                req.body.owner

            );

            res.json({

                success:true,

                message:"Lead assigned successfully.",

                data

            });

        }catch(err){

            next(err);

        }

    }

    async updateStatus(req,res,next){

        try{

            const data = await leadService.updateStatus(

                req.params.id,

                req.body.status

            );

            res.json({

                success:true,

                message:"Lead status updated.",

                data

            });

        }catch(err){

            next(err);

        }

    }

    async scheduleFollowup(req,res,next){

        try{

            const data = await leadService.scheduleFollowup(

                req.params.id,

                req.body.nextFollowUp

            );

            res.json({

                success:true,

                message:"Follow-up scheduled.",

                data

            });

        }catch(err){

            next(err);

        }

    }

    async markContacted(req,res,next){

        try{

            const data = await leadService.markContacted(req.params.id);

            res.json({

                success:true,

                message:"Lead marked as contacted.",

                data

            });

        }catch(err){

            next(err);

        }

    }

    async convertLead(req,res,next){

        try{

            const data = await leadService.convertLead(

                req.params.id,

                req.body

            );

            res.json({

                success:true,

                message:"Lead converted successfully.",

                data

            });

        }catch(err){

            next(err);

        }

    }

    async markLost(req,res,next){

        try{

            const data = await leadService.markLost(

                req.params.id,

                req.body.reason

            );

            res.json({

                success:true,

                message:"Lead marked as lost.",

                data

            });

        }catch(err){

            next(err);

        }

    }

    async markJunk(req,res,next){

        try{

            const data = await leadService.markJunk(req.params.id);

            res.json({

                success:true,

                message:"Lead marked as junk.",

                data

            });

        }catch(err){

            next(err);

        }

    }

    async updateZohoLeadId(req,res,next){

        try{

            const data = await leadService.updateZohoLeadId(

                req.params.id,

                req.body.zohoLeadId

            );

            res.json({

                success:true,

                message:"Zoho Lead ID updated.",

                data

            });

        }catch(err){

            next(err);

        }

    }

}

module.exports = new LeadController();