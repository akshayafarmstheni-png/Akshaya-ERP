const BaseRepository = require("../../core/repository/BaseRepository");
const Task = require("./task.model");

class TaskRepository extends BaseRepository {

    constructor() {
        super(Task);
    }

    /*
    |--------------------------------------------------------------------------
    | Task Number
    |--------------------------------------------------------------------------
    */

    async findByTaskNumber(taskNumber) {

        return await this.model
            .findOne({
                taskNumber,
                isDeleted: false
            })
            .populate("assignedBy assignedTo department activity project");

    }

    /*
    |--------------------------------------------------------------------------
    | Employee Tasks
    |--------------------------------------------------------------------------
    */

    async findByEmployee(employeeId) {

        return await this.model
            .find({
                assignedTo: employeeId,
                isDeleted: false
            })
            .sort({
                dueDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Assigned By
    |--------------------------------------------------------------------------
    */

    async findAssignedBy(employeeId) {

        return await this.model
            .find({
                assignedBy: employeeId,
                isDeleted: false
            })
            .sort({
                dueDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Department Tasks
    |--------------------------------------------------------------------------
    */

    async findByDepartment(departmentId) {

        return await this.model
            .find({
                department: departmentId,
                isDeleted: false
            })
            .sort({
                dueDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Activity Tasks
    |--------------------------------------------------------------------------
    */

    async findByActivity(activityId) {

        return await this.model.find({

            activity: activityId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Project Tasks
    |--------------------------------------------------------------------------
    */

    async findByProject(projectId) {

        return await this.model.find({

            project: projectId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Pending
    |--------------------------------------------------------------------------
    */

    async pendingTasks() {

        return await this.model.find({

            status: "PENDING",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | In Progress
    |--------------------------------------------------------------------------
    */

    async inProgressTasks() {

        return await this.model.find({

            status: "IN_PROGRESS",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Completed
    |--------------------------------------------------------------------------
    */

    async completedTasks() {

        return await this.model.find({

            status: "COMPLETED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Overdue
    |--------------------------------------------------------------------------
    */

    async overdueTasks() {

        return await this.model.find({

            dueDate: {

                $lt: new Date()

            },

            status: {

                $nin: [

                    "COMPLETED",

                    "CANCELLED"

                ]

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Today's Tasks
    |--------------------------------------------------------------------------
    */

    async todaysTasks() {

        const start = new Date();
        start.setHours(0,0,0,0);

        const end = new Date();
        end.setHours(23,59,59,999);

        return await this.model.find({

            dueDate: {

                $gte: start,

                $lte: end

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Upcoming
    |--------------------------------------------------------------------------
    */

    async upcomingTasks() {

        return await this.model.find({

            dueDate: {

                $gt: new Date()

            },

            isDeleted: false

        }).sort({

            dueDate: 1

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Team Workload
    |--------------------------------------------------------------------------
    */

    async workload(employeeId) {

        return await this.model.countDocuments({

            assignedTo: employeeId,

            status: {

                $nin: [

                    "COMPLETED",

                    "CANCELLED"

                ]

            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total = await this.model.countDocuments({
            isDeleted: false
        });

        const pending = await this.model.countDocuments({
            status: "PENDING",
            isDeleted: false
        });

        const inProgress = await this.model.countDocuments({
            status: "IN_PROGRESS",
            isDeleted: false
        });

        const completed = await this.model.countDocuments({
            status: "COMPLETED",
            isDeleted: false
        });

        const overdue = await this.model.countDocuments({

            dueDate: {
                $lt: new Date()
            },

            status: {
                $nin: [
                    "COMPLETED",
                    "CANCELLED"
                ]
            },

            isDeleted: false

        });

        return {

            total,

            pending,

            inProgress,

            completed,

            overdue

        };

    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {

        return await this.model.find({

            isDeleted: false,

            $or: [

                {
                    taskNumber: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    title: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    description: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    remarks: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

    }

}

module.exports = new TaskRepository();