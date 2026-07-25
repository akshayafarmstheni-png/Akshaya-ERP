const BaseRepository=require("../../core/repository/BaseRepository");
const Designation=require("./designation.model");

class DesignationRepository extends BaseRepository{

    constructor(){
        super(Designation);
    }

    async findByCode(designationCode){

        return await this.model.findOne({
            designationCode,
            isDeleted:false
        })
        .populate("company")
        .populate("branch")
        .populate("department");

    }

    async findByDepartment(departmentId){

        return await this.model.find({
            department:departmentId,
            isDeleted:false
        });

    }

    async getActiveDesignations(){

        return await this.model.find({
            status:"ACTIVE",
            isDeleted:false
        });

    }

}

module.exports=new DesignationRepository();