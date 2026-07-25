const BaseRepository = require("../../core/repository/BaseRepository");
const Branch = require("./branch.model");

class BranchRepository extends BaseRepository{

    constructor(){
        super(Branch);
    }

    async findByCode(branchCode){

        return await this.model.findOne({
            branchCode,
            isDeleted:false
        }).populate("company manager");

    }

    async findByCompany(companyId){

        return await this.model.find({
            company:companyId,
            isDeleted:false
        }).populate("company manager");

    }

    async getActiveBranches(){

        return await this.model.find({
            status:"ACTIVE",
            isDeleted:false
        }).populate("company manager");

    }

}

module.exports=new BranchRepository();