const BaseService = require("../../core/service/BaseService");
const permissionRepository = require("./permission.repository");

class PermissionService extends BaseService {

    constructor() {

        super(permissionRepository);

    }

    /**
     * Find By Code
     */
    async findByCode(code) {

        return await permissionRepository.findByCode(code);

    }

    /**
     * Find By Module
     */
    async findByModule(module) {

        return await permissionRepository.findByModule(module);

    }

    /**
     * Find By Action
     */
    async findByAction(action) {

        return await permissionRepository.findByAction(action);

    }

    /**
     * Find By Module & Action
     */
    async findByModuleAction(module, action) {

        return await permissionRepository.findByModuleAction(

            module,

            action

        );

    }

    /**
     * Get Module Permissions
     */
    async getModulePermissions(module) {

        return await permissionRepository.findByModule(module);

    }

}

module.exports = new PermissionService();