const BaseService=require("../../core/service/BaseService");
const branchRepository=require("./branch.repository");

class BranchService extends BaseService{

    constructor(){
        super(branchRepository);
    }

    async findByCode(branchCode){
        return await branchRepository.findByCode(branchCode);
    }

    async findByCompany(companyId){
        return await branchRepository.findByCompany(companyId);
    }

    async getActiveBranches(){
        return await branchRepository.getActiveBranches();
    }

}

module.exports=new BranchService();