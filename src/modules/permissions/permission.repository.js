const BaseRepository = require("../../core/repository/BaseRepository");
const Permission = require("./permission.model");

class PermissionRepository extends BaseRepository {

    constructor() {

        super(Permission);

    }

    /**
     * Find Permission By Code
     */
    async findByCode(code) {

        return await this.model.findOne({

            code,

            isDeleted: false

        });

    }

    /**
     * Find By Module
     */
    async findByModule(module) {

        return await this.model.find({

            module,

            isDeleted: false

        });

    }

    /**
     * Find By Action
     */
    async findByAction(action) {

        return await this.model.find({

            action,

            isDeleted: false

        });

    }

    /**
     * Find By Module & Action
     */
    async findByModuleAction(module, action) {

        return await this.model.findOne({

            module,

            action,

            isDeleted: false

        });

    }

}

module.exports = new PermissionRepository();