const BaseRepository = require("../../core/repository/BaseRepository");
const Role = require("./role.model");

class RoleRepository extends BaseRepository {

    constructor() {
        super(Role);
    }

    /**
     * Find Role By Name
     */
    async findByName(name) {

        return await this.model.findOne({

            name,

            isDeleted: false

        });

    }

    /**
     * Find Role By Code
     */
    async findByCode(code) {

        return await this.model.findOne({

            code,

            isDeleted: false

        });

    }

    /**
     * Get Role With Permissions
     */
    async getRoleWithPermissions(id) {

        return await this.model

            .findOne({

                _id: id,

                isDeleted: false

            })

            .populate("permissions")

            .lean();

    }

    /**
     * Assign Permissions
     */
    async assignPermissions(roleId, permissions) {

        return await this.model.findByIdAndUpdate(

            roleId,

            {

                permissions

            },

            {

                new: true

            }

        );

    }

}

module.exports = new RoleRepository();