const BaseController=require("../../core/controller/BaseController");
const designationService=require("./designation.service");

class DesignationController extends BaseController{

    constructor(){

        super(designationService);

        this.findByCode=this.findByCode.bind(this);
        this.findByDepartment=this.findByDepartment.bind(this);
        this.getActiveDesignations=this.getActiveDesignations.bind(this);

    }

    async findByCode(req,res,next){

        try{

            const data=await designationService.findByCode(req.params.designationCode);

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async findByDepartment(req,res,next){

        try{

            const data=await designationService.findByDepartment(req.params.departmentId);

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

    async getActiveDesignations(req,res,next){

        try{

            const data=await designationService.getActiveDesignations();

            res.json({
                success:true,
                data
            });

        }catch(err){

            next(err);

        }

    }

}

module.exports=new DesignationController();