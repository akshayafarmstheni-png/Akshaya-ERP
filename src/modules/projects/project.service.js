const BaseService = require("../../core/service/BaseService");
const projectRepository = require("./project.repository");

class ProjectService extends BaseService {

    constructor() {
        super(projectRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByProjectNumber(projectNumber) {

        return await projectRepository.findByProjectNumber(projectNumber);

    }

    async findByProjectName(projectName) {

        return await projectRepository.findByProjectName(projectName);

    }

    async findByManager(managerId) {

        return await projectRepository.findByManager(managerId);

    }

    async findByCustomer(customerId) {

        return await projectRepository.findByCustomer(customerId);

    }

    async findByEmployee(employeeId) {

        return await projectRepository.findByEmployee(employeeId);

    }

    async activeProjects() {

        return await projectRepository.activeProjects();

    }

    async plannedProjects() {

        return await projectRepository.plannedProjects();

    }

    async completedProjects() {

        return await projectRepository.completedProjects();

    }

    async onHoldProjects() {

        return await projectRepository.onHoldProjects();

    }

    async cancelledProjects() {

        return await projectRepository.cancelledProjects();

    }

    async overdueProjects() {

        return await projectRepository.overdueProjects();

    }

    /*
    |--------------------------------------------------------------------------
    | Team Management
    |--------------------------------------------------------------------------
    */

    async addMember(id, employeeId) {

        const project = await this.findById(id);

        if (!project) {

            throw new Error("Project not found.");

        }

        if (!project.members.includes(employeeId)) {

            project.members.push(employeeId);

        }

        return await project.save();

    }

    async removeMember(id, employeeId) {

        const project = await this.findById(id);

        if (!project) {

            throw new Error("Project not found.");

        }

        project.members = project.members.filter(

            member => member.toString() !== employeeId

        );

        return await project.save();

    }

    /*
    |--------------------------------------------------------------------------
    | Workflow
    |--------------------------------------------------------------------------
    */

    async startProject(id) {

        return await this.update(id, {

            status: "ACTIVE"

        });

    }

    async holdProject(id, remarks = "") {

        return await this.update(id, {

            status: "ON_HOLD",

            remarks

        });

    }

    async resumeProject(id) {

        return await this.update(id, {

            status: "ACTIVE"

        });

    }

    async completeProject(id, remarks = "") {

        return await this.update(id, {

            status: "COMPLETED",

            progress: 100,

            completedDate: new Date(),

            remarks

        });

    }

    async cancelProject(id, remarks = "") {

        return await this.update(id, {

            status: "CANCELLED",

            remarks

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Progress
    |--------------------------------------------------------------------------
    */

    async updateProgress(id, progress) {

        return await this.update(id, {

            progress

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Cost Management
    |--------------------------------------------------------------------------
    */

    async updateEstimatedCost(id, estimatedCost) {

        return await this.update(id, {

            estimatedCost

        });

    }

    async updateActualCost(id, actualCost) {

        return await this.update(id, {

            actualCost

        });

    }

    async updateBudget(id, budget) {

        return await this.update(id, {

            budget

        });

    }

    async costSummary(projectId) {

        return await projectRepository.costSummary(projectId);

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async statistics() {

        return await projectRepository.statistics();

    }

    async search(keyword) {

        return await projectRepository.search(keyword);

    }

}

module.exports = new ProjectService();