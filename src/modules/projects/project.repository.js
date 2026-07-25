const BaseRepository = require("../../core/repository/BaseRepository");
const Project = require("./project.model");

class ProjectRepository extends BaseRepository {

    constructor() {
        super(Project);
    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByProjectNumber(projectNumber) {

        return await this.model
            .findOne({
                projectNumber,
                isDeleted: false
            })
            .populate("customer manager members");

    }

    async findByProjectName(projectName) {

        return await this.model.find({

            projectName: {
                $regex: projectName,
                $options: "i"
            },

            isDeleted: false

        });

    }

    async findByManager(managerId) {

        return await this.model.find({

            manager: managerId,

            isDeleted: false

        }).sort({

            expectedEndDate: 1

        });

    }

    async findByCustomer(customerId) {

        return await this.model.find({

            customer: customerId,

            isDeleted: false

        });

    }

    async findByEmployee(employeeId) {

        return await this.model.find({

            members: employeeId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Status
    |--------------------------------------------------------------------------
    */

    async activeProjects() {

        return await this.model.find({

            status: "ACTIVE",

            isDeleted: false

        });

    }

    async plannedProjects() {

        return await this.model.find({

            status: "PLANNED",

            isDeleted: false

        });

    }

    async completedProjects() {

        return await this.model.find({

            status: "COMPLETED",

            isDeleted: false

        });

    }

    async onHoldProjects() {

        return await this.model.find({

            status: "ON_HOLD",

            isDeleted: false

        });

    }

    async cancelledProjects() {

        return await this.model.find({

            status: "CANCELLED",

            isDeleted: false

        });

    }

    async overdueProjects() {

        return await this.model.find({

            expectedEndDate: {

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
    | Cost Summary
    |--------------------------------------------------------------------------
    */

    async costSummary(projectId) {

        return await this.model.findById(
            projectId,
            {
                budget: 1,
                estimatedCost: 1,
                actualCost: 1,
                progress: 1,
                projectName: 1
            }
        );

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

        const planned = await this.model.countDocuments({

            status: "PLANNED",

            isDeleted: false

        });

        const active = await this.model.countDocuments({

            status: "ACTIVE",

            isDeleted: false

        });

        const completed = await this.model.countDocuments({

            status: "COMPLETED",

            isDeleted: false

        });

        const onHold = await this.model.countDocuments({

            status: "ON_HOLD",

            isDeleted: false

        });

        const overdue = await this.model.countDocuments({

            expectedEndDate: {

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

            planned,

            active,

            completed,

            onHold,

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

                    projectNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    projectName: {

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

module.exports = new ProjectRepository();