const BaseRepository = require("../../core/repository/BaseRepository");
const Activity = require("./activity.model");

class ActivityRepository extends BaseRepository {

    constructor() {
        super(Activity);
    }

    /*
    |--------------------------------------------------------------------------
    | Activity Number
    |--------------------------------------------------------------------------
    */

    async findByActivityNumber(activityNumber) {

        return await this.model
            .findOne({
                activityNumber,
                isDeleted: false
            })
            .populate("lead contact account assignedTo salesOrder");

    }

    /*
    |--------------------------------------------------------------------------
    | Lead Activities
    |--------------------------------------------------------------------------
    */

    async findByLead(leadId) {

        return await this.model
            .find({
                lead: leadId,
                isDeleted: false
            })
            .sort({
                dueDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Contact Activities
    |--------------------------------------------------------------------------
    */

    async findByContact(contactId) {

        return await this.model
            .find({
                contact: contactId,
                isDeleted: false
            })
            .sort({
                dueDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Account Activities
    |--------------------------------------------------------------------------
    */

    async findByAccount(accountId) {

        return await this.model
            .find({
                account: accountId,
                isDeleted: false
            })
            .sort({
                dueDate: 1
            });

    }

    /*
    |--------------------------------------------------------------------------
    | Employee Activities
    |--------------------------------------------------------------------------
    */

    async findByAssignedEmployee(employeeId) {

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
    | Open Activities
    |--------------------------------------------------------------------------
    */

    async openActivities() {

        return await this.model.find({

            status: "OPEN",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | In Progress
    |--------------------------------------------------------------------------
    */

    async inProgressActivities() {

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

    async completedActivities() {

        return await this.model.find({

            status: "COMPLETED",

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Overdue Activities
    |--------------------------------------------------------------------------
    */

    async overdueActivities() {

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
    | Today's Activities
    |--------------------------------------------------------------------------
    */

    async todaysActivities() {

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
    | Upcoming Activities
    |--------------------------------------------------------------------------
    */

    async upcomingActivities() {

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
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total =
            await this.model.countDocuments({

                isDeleted: false

            });

        const open =
            await this.model.countDocuments({

                status: "OPEN",

                isDeleted: false

            });

        const inProgress =
            await this.model.countDocuments({

                status: "IN_PROGRESS",

                isDeleted: false

            });

        const completed =
            await this.model.countDocuments({

                status: "COMPLETED",

                isDeleted: false

            });

        const overdue =
            await this.model.countDocuments({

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

            open,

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

                    activityNumber: {

                        $regex: keyword,

                        $options: "i"

                    }

                },

                {

                    subject: {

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

                    location: {

                        $regex: keyword,

                        $options: "i"

                    }

                }

            ]

        });

    }

}

module.exports = new ActivityRepository();