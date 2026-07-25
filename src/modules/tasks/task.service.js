const BaseService = require("../../core/service/BaseService");
const taskRepository = require("./task.repository");

class TaskService extends BaseService {

    constructor() {
        super(taskRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByTaskNumber(taskNumber) {

        return await taskRepository.findByTaskNumber(taskNumber);

    }

    async findByEmployee(employeeId) {

        return await taskRepository.findByEmployee(employeeId);

    }

    async findAssignedBy(employeeId) {

        return await taskRepository.findAssignedBy(employeeId);

    }

    async findByDepartment(departmentId) {

        return await taskRepository.findByDepartment(departmentId);

    }

    async findByActivity(activityId) {

        return await taskRepository.findByActivity(activityId);

    }

    async findByProject(projectId) {

        return await taskRepository.findByProject(projectId);

    }

    async pendingTasks() {

        return await taskRepository.pendingTasks();

    }

    async inProgressTasks() {

        return await taskRepository.inProgressTasks();

    }

    async completedTasks() {

        return await taskRepository.completedTasks();

    }

    async overdueTasks() {

        return await taskRepository.overdueTasks();

    }

    async todaysTasks() {

        return await taskRepository.todaysTasks();

    }

    async upcomingTasks() {

        return await taskRepository.upcomingTasks();

    }

    /*
    |--------------------------------------------------------------------------
    | Assignment
    |--------------------------------------------------------------------------
    */

    async assignTask(id, employeeId) {

        return await this.update(id, {

            assignedTo: employeeId

        });

    }

    async reassignTask(id, employeeId) {

        return await this.update(id, {

            assignedTo: employeeId,

            status: "PENDING"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Workflow
    |--------------------------------------------------------------------------
    */

    async startTask(id) {

        return await this.update(id, {

            status: "IN_PROGRESS"

        });

    }

    async updateProgress(id, progress) {

        return await this.update(id, {

            progress

        });

    }

    async completeTask(id, remarks = "") {

        return await this.update(id, {

            status: "COMPLETED",

            progress: 100,

            completedDate: new Date(),

            remarks

        });

    }

    async cancelTask(id, remarks = "") {

        return await this.update(id, {

            status: "CANCELLED",

            remarks

        });

    }

    async holdTask(id, remarks = "") {

        return await this.update(id, {

            status: "ON_HOLD",

            remarks

        });

    }

    async resumeTask(id) {

        return await this.update(id, {

            status: "IN_PROGRESS"

        });

    }

    async markOverdue(id) {

        return await this.update(id, {

            status: "OVERDUE"

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Time Tracking
    |--------------------------------------------------------------------------
    */

    async updateActualHours(id, actualHours) {

        return await this.update(id, {

            actualHours

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Team Workload
    |--------------------------------------------------------------------------
    */

    async workload(employeeId) {

        return await taskRepository.workload(employeeId);

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await taskRepository.statistics();

    }

    async search(keyword) {

        return await taskRepository.search(keyword);

    }

}

module.exports = new TaskService();