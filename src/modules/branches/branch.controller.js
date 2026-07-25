const BaseController=require("../../core/controller/BaseController");
const branchService=require("./branch.service");

class BranchController extends BaseController{

    constructor(){

        super(branchService);

        this.findByCode=this.findByCode.bind(this);
        this.findByCompany=this.findByCompany.bind(this);
        this.getActiveBranches=this.getActiveBranches.bind(this);

    }

    async findByCode(req,res,next){

        try{

            const data=await branchService.findByCode(req.params.branchCode);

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

            const data=await branchService.findByCompany(req.params.companyId);

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async getActiveBranches(req,res,next){

        try{

            const data=await branchService.getActiveBranches();

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

}

module.exports=new BranchController();