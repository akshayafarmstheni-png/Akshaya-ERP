const BaseService = require("../../core/service/BaseService");
const leadRepository = require("./lead.repository");

class LeadService extends BaseService {

    constructor() {
        super(leadRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Find Methods
    |--------------------------------------------------------------------------
    */

    async findByLeadNumber(leadNumber) {
        return await leadRepository.findByLeadNumber(leadNumber);
    }

    async findByZohoLeadId(zohoLeadId) {
        return await leadRepository.findByZohoLeadId(zohoLeadId);
    }

    async findByOwner(ownerId) {
        return await leadRepository.findByOwner(ownerId);
    }

    async findByCompany(companyId) {
        return await leadRepository.findByCompany(companyId);
    }

    async findByBranch(branchId) {
        return await leadRepository.findByBranch(branchId);
    }

    async findByStatus(status) {
        return await leadRepository.findByStatus(status);
    }

    async findBySource(source) {
        return await leadRepository.findBySource(source);
    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {
        return await leadRepository.search(keyword);
    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {
        return await leadRepository.statistics();
    }

    async todayFollowups() {
        return await leadRepository.todayFollowups();
    }

    async upcomingFollowups(days) {
        return await leadRepository.upcomingFollowups(days);
    }

    async convertedLeads() {
        return await leadRepository.convertedLeads();
    }

    /*
    |--------------------------------------------------------------------------
    | Assign Lead
    |--------------------------------------------------------------------------
    */

    async assignLead(id, ownerId) {

        return await this.repository.update(id, {

            owner: ownerId,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Update Lead Status
    |--------------------------------------------------------------------------
    */

    async updateStatus(id, status) {

        return await this.repository.update(id, {

            leadStatus: status,

            lastContactedAt: new Date(),

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Schedule Followup
    |--------------------------------------------------------------------------
    */

    async scheduleFollowup(id, followupDate) {

        return await this.repository.update(id, {

            nextFollowUp: followupDate,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Mark Contacted
    |--------------------------------------------------------------------------
    */

    async markContacted(id) {

        return await this.repository.update(id, {

            leadStatus: "CONTACTED",

            lastContactedAt: new Date(),

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Convert Lead
    |--------------------------------------------------------------------------
    */

    async convertLead(id, conversionData) {

        return await this.repository.update(id, {

            converted: true,

            convertedContact: conversionData.contact,

            convertedAccount: conversionData.account,

            convertedOpportunity: conversionData.opportunity,

            leadStatus: "WON",

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Mark Lost
    |--------------------------------------------------------------------------
    */

    async markLost(id, reason = "") {

        return await this.repository.update(id, {

            leadStatus: "LOST",

            lossReason: reason,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Mark Junk
    |--------------------------------------------------------------------------
    */

    async markJunk(id) {

        return await this.repository.update(id, {

            leadStatus: "JUNK",

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Sync Zoho Lead
    |--------------------------------------------------------------------------
    */

    async updateZohoLeadId(id, zohoLeadId) {

        return await this.repository.update(id, {

            zohoLeadId,

            updatedAt: new Date()

        });

    }

}

module.exports = new LeadService();