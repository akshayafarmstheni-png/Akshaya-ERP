const BaseService=require("../../core/service/BaseService");
const designationRepository=require("./designation.repository");

class DesignationService extends BaseService{

    constructor(){
        super(designationRepository);
    }

    async findByCode(code){
        return await designationRepository.findByCode(code);
    }

    async findByDepartment(id){
        return await designationRepository.findByDepartment(id);
    }

    async getActiveDesignations(){
        return await designationRepository.getActiveDesignations();
    }

}

module.exports=new DesignationService();