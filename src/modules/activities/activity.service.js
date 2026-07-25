const BaseService = require("../../core/service/BaseService");
const activityRepository = require("./activity.repository");

class ActivityService extends BaseService {

    constructor() {
        super(activityRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByActivityNumber(activityNumber) {

        return await activityRepository.findByActivityNumber(
            activityNumber
        );

    }

    async findByLead(leadId) {

        return await activityRepository.findByLead(leadId);

    }

    async findByContact(contactId) {

        return await activityRepository.findByContact(contactId);

    }

    async findByAccount(accountId) {

        return await activityRepository.findByAccount(accountId);

    }

    async findByAssignedEmployee(employeeId) {

        return await activityRepository.findByAssignedEmployee(
            employeeId
        );

    }

    async openActivities() {

        return await activityRepository.openActivities();

    }

    async inProgressActivities() {

        return await activityRepository.inProgressActivities();

    }

    async completedActivities() {

        return await activityRepository.completedActivities();

    }

    async overdueActivities() {

        return await activityRepository.overdueActivities();

    }

    async todaysActivities() {

        return await activityRepository.todaysActivities();

    }

    async upcomingActivities() {

        return await activityRepository.upcomingActivities();

    }

    /*
    |--------------------------------------------------------------------------
    | Assignment
    |--------------------------------------------------------------------------
    */

    async assignEmployee(id, employeeId) {

        return await this.update(id, {

            assignedTo: employeeId

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Activity Workflow
    |--------------------------------------------------------------------------
    */

    async startActivity(id) {

        return await this.update(id, {

            status: "IN_PROGRESS"

        });

    }

    async completeActivity(id, outcome = "") {

        return await this.update(id, {

            status: "COMPLETED",

            completedDate: new Date(),

            outcome

        });

    }

    async cancelActivity(id, reason = "") {

        return await this.update(id, {

            status: "CANCELLED",

            outcome: reason

        });

    }

    async markOverdue(id) {

        return await this.update(id, {

            status: "OVERDUE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Follow Up
    |--------------------------------------------------------------------------
    */

    async scheduleFollowUp(id, nextFollowUpDate) {

        return await this.update(id, {

            nextFollowUpDate

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reminder
    |--------------------------------------------------------------------------
    */

    async markReminderSent(id) {

        return await this.update(id, {

            reminderSent: true

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await activityRepository.statistics();

    }

    async search(keyword) {

        return await activityRepository.search(keyword);

    }

}

module.exports = new ActivityService();